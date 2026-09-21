from dotenv import load_dotenv
load_dotenv()
import os
import json
import PIL.Image
import io
from fastapi import UploadFile, File
import re
import pandas as pd
import joblib
from typing import List, Dict, TypedDict, Optional, Union, Any
from datetime import datetime, timedelta, timezone
from schemas.assessment import AssessmentRequest, AnswerRequest
# NEW SDK IMPORT (Fixes the warning)
from google import genai
from google.genai import types

from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from pydantic import BaseModel, Field, EmailStr
from motor.motor_asyncio import AsyncIOMotorClient
from passlib.context import CryptContext
from jose import JWTError, jwt
from bson import ObjectId
from langgraph.graph import StateGraph
from ai.chains import explanation_chain  # ✅ LCEL-compatible chain
from ai.roadmap_chain import generate_roadmap, generate_roadmap_image_prompt
# ✅ Initialize New Gemini Client
client_gemini = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
MODEL_ID = "gemini-2.5-flash-lite" # Latest stable lightweight model
# --------------------
# Load ML Models
# --------------------
confidence_model = joblib.load("domain_confidence_model.pkl")
stream_model = joblib.load("domain_stream_model.pkl")
label_encoder = joblib.load("domain_label_encoder.pkl")

# --------------------
# FastAPI App
# --------------------
app = FastAPI(title="AI LMS – Stream Predictor", version="1.2")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --------------------
# MongoDB
# --------------------
client = AsyncIOMotorClient("mongodb://localhost:27017")
db = client.ai_lms
students_col = db.students
assessments_col = db.assessments

# --------------------
# Security
# --------------------
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

SECRET_KEY = os.getenv("SECRET_KEY")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="login")


def hash_password(password: str) -> str:
    return pwd_context.hash(password)


def verify_password(plain: str, hashed: str) -> bool:
    return pwd_context.verify(plain, hashed)


def create_access_token(data: dict, expires_delta: timedelta | None = None):
    to_encode = data.copy()
    now = datetime.utcnow()
    expire = now + (expires_delta or timedelta(minutes=15))
    to_encode.update({
        "exp": expire,
        "iat": now,
        "sub": data["sub"]
    })
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)



# --------------------
# Schemas
# --------------------
class StudentRegister(BaseModel):
    name: str
    email: EmailStr
    password: str


class DomainScores(BaseModel):
    stem_avg: float = Field(..., ge=0, le=100)
    commerce_avg: float = Field(..., ge=0, le=100)
    humanities_avg: float = Field(..., ge=0, le=100)
    creative_avg: float = Field(..., ge=0, le=100)


class PredictRequest(BaseModel):
    scores: DomainScores


class AssessmentOut(BaseModel):
    id: str
    scores: dict
    predicted_confidence: float
    predicted_stream: str
    timestamp: datetime
    voice_analysis: Optional[str] = None
    growth_roadmap: Optional[Union[str, List[Dict[str, Any]]]] = None 
    analysis_text: Optional[str] = None

class AssessmentState(TypedDict, total=False):
    assessment_type: str
    subject: str
    difficulty: str
    num_questions: int

    questions: List[Dict]
    user_answers: List[int]

    score: int
    analysis: Dict
    analysis_text: str
    study_roadmap: List[Dict]

class RoadmapRequest(BaseModel):
    interest: str = Field(..., min_length=2, max_length=100)



# --------------------
# Mapping Utility
# --------------------
def map_extracted_to_domains(extracted_data: List[Dict]):
    """Groups any subject into 4 core academic domains."""
    mapping = {
        "stem": ["math", "physics", "chemistry", "biology", "it", "computer", "science", "algebra", "geometry"],
        "commerce": ["accounts", "economics", "business", "commerce", "statistics"],
        "humanities": ["history", "civics", "geography", "social", "sociology", "psychology", "english", "hindi"],
        "creative": ["music", "arts", "dance", "physical education", "yoga", "fine arts", "fashion"]
    }
    
    domain_scores = {"stem": [], "commerce": [], "humanities": [], "creative": []}
    
    for item in extracted_data:
        name = item['subject'].lower()
        score = item['score']
        
        assigned = False
        for domain, keywords in mapping.items():
            if any(kw in name for kw in keywords):
                domain_scores[domain].append(score)
                assigned = True
                break
        
        # Default to Humanities/General if no keyword matches
        if not assigned:
            domain_scores["humanities"].append(score)

    # Calculate final averages for each domain
    return {
        "stem_avg": sum(domain_scores["stem"]) / len(domain_scores["stem"]) if domain_scores["stem"] else 0,
        "commerce_avg": sum(domain_scores["commerce"]) / len(domain_scores["commerce"]) if domain_scores["commerce"] else 0,
        "humanities_avg": sum(domain_scores["humanities"]) / len(domain_scores["humanities"]) if domain_scores["humanities"] else 0,
        "creative_avg": sum(domain_scores["creative"]) / len(domain_scores["creative"]) if domain_scores["creative"] else 0,
    }


def extract_json(text):
    # Find the JSON block (between curly braces)
    match = re.search(r'\{.*\}', text, re.DOTALL)
    if match:
        json_str = match.group()
        try:
            # Add strict=False to handle control characters/invalid escapes
            return json.loads(json_str, strict=False)
        except json.JSONDecodeError:
            # Fallback: manually escape backslashes if strict=False isn't enough
            fixed_str = json_str.replace("\\", "\\\\")
            return json.loads(fixed_str, strict=False)
    return None


def generate_questions(state: AssessmentState):
    prompt = f"""
    Create a {state['assessment_type']} assessment for Subject: {state['subject']}.
    Difficulty: {state['difficulty']}, Questions: {state['num_questions']}.
    Output ONLY valid JSON:
    {{
      "questions": [
        {{"question": "text", "options": ["a", "b", "c", "d"], "answer": 0, "topic": "name"}}
      ]
    }}
    """
    # New SDK syntax
    response = client_gemini.models.generate_content(model=MODEL_ID, contents=prompt)
    data = extract_json(response.text)
    state["questions"] = data["questions"]
    return state



def evaluate_answers(state: AssessmentState):
    correct = 0
    topic_stats = {}

    for q, user_ans in zip(state["questions"], state["user_answers"]):
        topic = q["topic"]
        topic_stats.setdefault(topic, {"correct": 0, "total": 0})

        topic_stats[topic]["total"] += 1

        if user_ans == q["answer"]:
            correct += 1
            topic_stats[topic]["correct"] += 1

    state["score"] = correct
    state["analysis"] = topic_stats
    return state


def analyze_performance(state: AssessmentState):
    # This prompt now asks for TWO things: Text analysis AND a JSON Roadmap
    prompt = f"""
    Based on this performance data: {state['analysis']}
    1. Write a short performance summary.
    2. Create a 'study_roadmap' for the next 7 days.
    
    Output ONLY valid JSON:
    {{
      "summary": "Strengths and weaknesses text...",
      "roadmap": [
        {{"day": "Day 1-2", "topic": "Topic Name", "resource": "Specific study focus"}}
      ]
    }}
    """
    response = client_gemini.models.generate_content(model=MODEL_ID, contents=prompt)
    data = extract_json(response.text)
    
    state["analysis_text"] = data.get("summary", "Analysis completed.")
    state["study_roadmap"] = data.get("roadmap", [])
    return state

# --------------------
# Utilities
# --------------------
def compute_features(scores: Dict):
    avg_score = sum(scores.values()) / len(scores)
    science_avg = (
        scores["math"] + scores["physics"] + scores["chemistry"]
    ) / 3

    return {
        **scores,
        "avg_score": avg_score,
        "science_avg": science_avg,
    }


async def get_current_student(token: str = Depends(oauth2_scheme)):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        student_id = payload.get("sub")
        if not student_id:
            raise HTTPException(status_code=401, detail="Invalid token")
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

    student = await students_col.find_one({"_id": ObjectId(student_id)})
    if not student:
        raise HTTPException(status_code=401, detail="Student not found")

    return student

# --------------------
# Routes
# --------------------
@app.get("/")
def root():
    return {"message": "AI LMS Backend with MongoDB Running"}

# Add this near your other student-related routes
@app.get("/users/me")
async def get_me(current_student: dict = Depends(get_current_student)):
    # current_student is already fetched by the dependency logic you wrote
    return {
        "id": str(current_student["_id"]),
        "name": current_student["name"],
        "email": current_student["email"],
        "created_at": current_student["created_at"]
    }

@app.post("/register")
async def register_student(student: StudentRegister):
    if await students_col.find_one({"email": student.email}):
        raise HTTPException(status_code=400, detail="Email already registered")

    doc = {
        "name": student.name,
        "email": student.email,
        "password_hash": hash_password(student.password),
        "created_at": datetime.utcnow(),
    }

    result = await students_col.insert_one(doc)
    return {"student_id": str(result.inserted_id)}


@app.post("/login")
async def login_student(form_data: OAuth2PasswordRequestForm = Depends()):
    user = await students_col.find_one({"email": form_data.username})
    if not user or not verify_password(form_data.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    token = create_access_token({"sub": str(user["_id"])})
    return {"access_token": token, "token_type": "bearer"}


@app.post("/predict")
async def predict_stream(
    data: PredictRequest,
    current_student: dict = Depends(get_current_student),
):
    # 1. Prepare Dataframe from Domain Scores
    features = data.scores.dict()
    df = pd.DataFrame([features])

    # 2. Predict confidence using domain model
    pred_conf = confidence_model.predict(df)[0]

    # 3. Add confidence for Stream prediction
    df["predicted_confidence"] = pred_conf

    # 4. Predict stream
    stream_idx = stream_model.predict(df)[0]
    stream = label_encoder.inverse_transform([stream_idx])[0]

    # 5. Save assessment
    doc = {
        "student_id": str(current_student["_id"]),
        "domain_scores": features,
        "predicted_confidence": round(pred_conf, 2),
        "predicted_stream": stream,
        "timestamp": datetime.timezone.utc(),
    }
    result = await assessments_col.insert_one(doc)

    return {
        "confidence_score": round(pred_conf, 2),
        "recommended_stream": stream,
        "assessment_id": str(result.inserted_id),
    }




@app.post("/predict-from-marksheet")
async def predict_from_marksheet(
    file: UploadFile = File(...),
    current_student: dict = Depends(get_current_student)
):
    # 1. Process Image
    content = await file.read()
    img = PIL.Image.open(io.BytesIO(content))

    # 2. Dynamic AI Extraction
    prompt = """
    Identify EVERY subject and its corresponding marks from this marksheet.
    Return ONLY a JSON list: [{"subject": "Name", "score": 85}]
    """
    
    response = client_gemini.models.generate_content(model=MODEL_ID, contents=[prompt, img])
    
    try:
        clean_json = re.search(r'\[.*\]', response.text, re.DOTALL).group()
        extracted_list = json.loads(clean_json)
    except:
        raise HTTPException(status_code=400, detail="Could not parse marksheet image.")

    # 3. Map to Domains
    domain_scores = map_extracted_to_domains(extracted_list)
    df = pd.DataFrame([domain_scores])

    # 4. Run ML Pipeline
    pred_conf = confidence_model.predict(df)[0]
    df["predicted_confidence"] = pred_conf
    
    stream_idx = stream_model.predict(df)[0]
    stream = label_encoder.inverse_transform([stream_idx])[0]

    # 5. Save Result
    doc = {
        "student_id": str(current_student["_id"]),
        "extracted_subjects": extracted_list,
        "domain_scores": domain_scores,
        "predicted_confidence": round(pred_conf, 2),
        "predicted_stream": stream,
        "timestamp": datetime.utcnow(),
    }
    result = await assessments_col.insert_one(doc)

    return {
        "extracted_subjects": extracted_list,
        "domain_scores": domain_scores,
        "confidence_score": round(pred_conf, 2),
        "recommended_stream": stream,
        "assessment_id": str(result.inserted_id)
    }


@app.get("/history", response_model=List[AssessmentOut])
async def get_prediction_history(
    current_student: dict = Depends(get_current_student),
):
    # Search for all assessments belonging to this student
    cursor = assessments_col.find(
        {"student_id": str(current_student["_id"])}
    ).sort("timestamp", -1)

    history = []
    async for doc in cursor:
        # Use .get() to avoid KeyErrors if a specific field is missing
        history.append({
            "id": str(doc["_id"]),
            "scores": doc.get("scores", {}),
            # ✅ Handle both old and new key names for confidence
            "predicted_confidence": doc.get("confidence_score") or doc.get("predicted_confidence", 0),
            "predicted_stream": doc.get("recommended_stream") or doc.get("predicted_stream", "Unknown"),
            "voice_analysis": doc.get("voice_analysis", "No voice data available"),
            "growth_roadmap": doc.get("growth_roadmap", "No roadmap generated"),
            "timestamp": doc.get("timestamp"),
        })

    return history


# @app.get("/explain/{assessment_id}")
# async def explain_prediction(
#     assessment_id: str,
#     current_student: dict = Depends(get_current_student),
# ):
#     assessment = await assessments_col.find_one({
#         "_id": ObjectId(assessment_id),
#         "student_id": str(current_student["_id"]),
#     })

#     if not assessment:
#         raise HTTPException(status_code=404, detail="Assessment not found")

#     explanation = explanation_chain(
#         scores=assessment["scores"],
#         stream=assessment["predicted_stream"],
#         confidence=assessment["predicted_confidence"],
#     )

#     return {"explanation": explanation}

from bson import ObjectId

@app.get("/explain/{assessment_id}")
async def explain_prediction(
    assessment_id: str,
    current_student: dict = Depends(get_current_student),
):
    # 1. Find the assessment
    assessment = await assessments_col.find_one({
        "_id": ObjectId(assessment_id),
        "student_id": str(current_student["_id"]),
    })

    if not assessment:
        raise HTTPException(status_code=404, detail="Assessment not found")

    # 2. Extract data using fallbacks for old/new key names
    # This ensures your history works for both old and new records
    scores = assessment.get("scores", {})
    stream = assessment.get("recommended_stream") or assessment.get("predicted_stream", "Unknown")
    confidence = assessment.get("confidence_score") or assessment.get("predicted_confidence", 0)

    # 3. Check if an explanation already exists to save AI credits/time
    # If you saved it during the test, we just return it.
    existing_explanation = assessment.get("explanation")
    if existing_explanation:
        return {
            "explanation": existing_explanation,
            "voice_analysis": assessment.get("voice_analysis"),
            "growth_roadmap": assessment.get("growth_roadmap")
        }

    # 4. If no explanation exists, generate it
    try:
        explanation = explanation_chain(
            scores=scores,
            stream=stream,
            confidence=confidence,
        )
        
        # 5. Optional: Update the document so it's cached for next time
        await assessments_col.update_one(
            {"_id": ObjectId(assessment_id)},
            {"$set": {"explanation": explanation}}
        )

        return {
            "explanation": explanation,
            "voice_analysis": assessment.get("voice_analysis", "No voice data recorded."),
            "growth_roadmap": assessment.get("growth_roadmap", "Roadmap not generated.")
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI Explanation failed: {str(e)}")




# @app.get("/roadmap/{assessment_id}")
# async def generate_career_roadmap(
#     assessment_id: str,
#     current_student: dict = Depends(get_current_student),
# ):
#     assessment = await assessments_col.find_one({
#         "_id": ObjectId(assessment_id),
#         "student_id": str(current_student["_id"]),
#     })

#     if not assessment:
#         raise HTTPException(status_code=404, detail="Assessment not found")

#     roadmap_text = generate_roadmap(
#         # scores=assessment["scores"],
#         # stream=assessment["predicted_stream"]
#         scores=assessment["domain_scores"],
#         stream=assessment["predicted_stream"],
#         interest=data.interest # Pass the interest here
#     )

#     image_prompt = generate_roadmap_image_prompt(
#         assessment["predicted_stream"]
#     )

#     return {
#         "roadmap": roadmap_text,
#         "image_prompt": image_prompt
#     }



@app.post("/roadmap/{assessment_id}")
async def generate_career_roadmap(
    assessment_id: str,
    data: RoadmapRequest,  # This defines "data" and fixes your error
    current_student: dict = Depends(get_current_student),
):
    # 1. Fetch the previous assessment from MongoDB
    assessment = await assessments_col.find_one({
        "_id": ObjectId(assessment_id),
        "student_id": str(current_student["_id"]),
    })

    if not assessment:
        raise HTTPException(status_code=404, detail="Assessment not found")

    # 2. Generate the roadmap text using Domain Scores and Interest
    roadmap_text = generate_roadmap(
        scores=assessment["domain_scores"],
        stream=assessment["predicted_stream"],
        interest=data.interest # Now data.interest is valid!
    )

    # 3. Generate the AI image prompt including the interest
    image_prompt = generate_roadmap_image_prompt(
        stream=assessment["predicted_stream"],
        interest=data.interest
    )

    return {
        "roadmap": roadmap_text,
        "image_prompt": image_prompt,
        "aligned_interest": data.interest
    }

question_graph = StateGraph(AssessmentState)
question_graph.add_node("generate", generate_questions)
question_graph.set_entry_point("generate")
question_graph = question_graph.compile()
evaluation_graph = StateGraph(AssessmentState)

evaluation_graph.add_node("evaluate", evaluate_answers)
evaluation_graph.add_node("analyze", analyze_performance)

evaluation_graph.set_entry_point("evaluate")
evaluation_graph.add_edge("evaluate", "analyze")

evaluation_graph = evaluation_graph.compile()



@app.post("/assessment/start")
async def start_assessment(
    data: AssessmentRequest,
    current_student: dict = Depends(get_current_student),
):
    state = question_graph.invoke({
        "assessment_type": data.assessment_type,
        "subject": data.subject,
        "difficulty": data.difficulty,
        "num_questions": data.num_questions,
    })

    return {
        "questions": state["questions"],
        "state": {
            "assessment_type": data.assessment_type,
            "subject": data.subject,
            "difficulty": data.difficulty,
            "num_questions": data.num_questions,
            "questions": state["questions"],
        }
    }




@app.post("/assessment/submit")
async def submit_answers(
    data: AnswerRequest,
    current_student: dict = Depends(get_current_student),
):
    final_state = evaluation_graph.invoke({
        **data.state,
        "user_answers": data.answers,
    })

    voice_feedback = None
    if data.voice_explanation:
        # We tell the AI what the subject was to provide context for the "Correct Concept"
        subject = data.state.get("subject", "General Topic")
        voice_feedback = evaluate_voice_answer(
            student_explanation=data.voice_explanation,
            correct_concept=f"A comprehensive explanation of {subject} covering core principles."
        )

    result_doc = {
        "student_id": str(current_student["_id"]),
        "assessment_type": data.state["assessment_type"],
        "subject": data.state["subject"],
        "difficulty": data.state["difficulty"],
        "questions": data.state["questions"],
        "user_answers": data.answers,
        "score": final_state["score"],
        "analysis": final_state["analysis"],
        "analysis_text": final_state["analysis_text"],
        "voice_feedback": voice_feedback,
        "study_roadmap": final_state.get("study_roadmap", []),
        "created_at": datetime.now(timezone.utc),
    }

    await db.assessment_results.insert_one(result_doc)

    return {
        "score": final_state["score"],
        "analysis": final_state["analysis"],
        "analysis_text": final_state["analysis_text"],
        "voice_feedback": voice_feedback,
        "study_roadmap": final_state.get("study_roadmap", [])
    }



@app.get("/assessment/history")
async def assessment_history(
    current_student: dict = Depends(get_current_student),
):
    # Query the collection
    cursor = db.assessment_results.find(
        {"student_id": str(current_student["_id"])}
    ).sort("created_at", -1)

    history = []
    async for doc in cursor:
        # Extract the raw date - handles both String and MongoDB Date object formats
        raw_date = doc.get("created_at")
        clean_timestamp = raw_date["$date"] if isinstance(raw_date, dict) and "$date" in raw_date else raw_date

        history.append({
            "id": str(doc["_id"]),
            "_id": str(doc["_id"]),  # Include both to be safe for React keys
            "assessment_type": doc.get("assessment_type", "Standard"),
            "subject": doc.get("subject", "General"),
            "difficulty": doc.get("difficulty", "Medium"),
            "score": doc.get("score", 0),
            "analysis": doc.get("analysis", {}),
            "analysis_text": doc.get("analysis_text", "No detailed analysis available."),
            
            # ✅ VOICE ANALYSIS MAPPING
            "voice_feedback": doc.get("voice_feedback"), # or doc.get("voice_analysis")
            
            # ✅ ROADMAP MAPPING
            "study_roadmap": doc.get("study_roadmap") or doc.get("growth_roadmap") or [],
            
            # DATE MAPPING
            "created_at": raw_date, # Keeps original for your existing frontend logic
            "timestamp": clean_timestamp, # Added for your "Relative Time" helper
        })

    return history



def evaluate_voice_answer(student_explanation: str, correct_concept: str):
    prompt = f"""
    Compare the student's explanation with the correct concept.
    
    Correct Concept: {correct_concept}
    Student Explanation: {student_explanation}
    
    Rate the explanation from 0 to 100 based on:
    1. Accuracy of facts.
    2. Use of key terminology.
    3. Clarity.

    Return JSON: {{"score": 85, "feedback": "Great job, but you forgot to mention X..."}}
    """
    
    # Use your gemini-1.5-flash model here
    response = client_gemini.models.generate_content(model=MODEL_ID, contents=prompt)
    return extract_json(response.text)

