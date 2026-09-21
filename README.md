# Confidence & Score Evaluation System for Students

A full-stack web app that helps a student figure out which academic stream (Science,
Commerce, Humanities, or Arts) suits them best after Class 10 — and tells them **how
confident** it is in that recommendation, not just what the recommendation is.

It also includes an AI-powered quiz/assessment system, a voice-based answer evaluator,
and a personalized career roadmap generator.

---

## The problem it solves

Most "which stream should I pick" tools just give you an answer. They don't tell you
*how sure* that answer is. Two students can both get "Science" as a recommendation —
but one of them might be a clear-cut Science student, while the other is almost equally
good at Commerce too, and the tool is basically guessing. This project surfaces that
difference with a confidence score, so the recommendation is honest about its own
certainty.

---

## How the confidence score is calculated (in plain terms)

This is the core idea of the whole project, so here's the simple version:

1. **Every student's scores are grouped into 4 domains**: STEM, Commerce, Humanities,
   and Creative (Arts). Instead of tracking every individual subject, the app averages
   scores within each of these 4 buckets.

2. **To teach the model what "confidence" means, we first had to define it ourselves.**
   Since no real dataset of "correct" confidence scores exists, we generated a large
   synthetic dataset (2,000 fake student records) with random domain scores, and
   computed a confidence value for each one using a simple rule:

   > **If one domain clearly beats the other three, confidence is high.**
   > **If all four domains are close together, confidence is low** — because it's
   > genuinely unclear which stream fits best.

   In formula terms (simplified):
   ```
   top_domain_score = the highest of the 4 domain averages
   avg_of_others    = average of the other 3 domains
   confidence        = (top_domain_score - avg_of_others) × 2 + (top_domain_score × 0.5)
   ```
   This number is then capped between 30 and 100, so it's always a believable
   percentage — never absurdly low or over 100.

3. **A machine learning model learns this pattern.** A Random Forest Regressor is
   trained on the synthetic dataset to predict the confidence score directly from the
   4 domain averages — so at runtime, the app doesn't need to re-run that formula. It
   just asks the trained model, "given these 4 scores, what would the confidence be?"
   This model was accurate to within about 5.6 points on average (MAE ≈ 5.58) during
   testing.

4. **That predicted confidence is then used as an extra clue for stream prediction.**
   A second model — a Random Forest Classifier — takes the 4 domain scores **plus**
   the predicted confidence score, and predicts the actual recommended stream
   (Science / Commerce / Humanities / Arts). Feeding in the confidence score as an
   extra input helps this second model make better decisions, since it now knows not
   just the scores but how "clear-cut" the case is. This classifier reached about
   87.75% accuracy on the test data.

So in short: **domain scores → predicted confidence (model #1) → domain scores +
confidence → predicted stream (model #2)**.

---

## Complete flow of the app (student's perspective)

1. **Sign up / Log in** — Standard email + password auth. Passwords are hashed
   (bcrypt) and a JWT access token is issued on login, which the app uses to
   authenticate every subsequent request.

2. **Get a stream recommendation**, two ways:
   - **Manual entry**: the student types in their scores for each of the 4 domains.
   - **Upload a marksheet photo**: the student just uploads a picture of their report
     card. Gemini (Google's AI model) reads the image, pulls out every subject and its
     marks, and the app automatically sorts each subject into one of the 4 domains
     (e.g., "Physics" → STEM, "Economics" → Commerce) and averages them.

3. **The two ML models run** (as described above) to produce a **confidence score**
   and a **recommended stream**. Both get saved to the database, tied to that
   student's account.

4. **An AI explanation is generated.** Using the scores, stream, and confidence, a
   language model writes a short, friendly explanation for *why* this stream was
   recommended — in plain language a student can actually understand, not just raw
   numbers.

5. **Optional: a personalized career roadmap.** The student can share a personal
   interest (e.g., "robotics" or "fashion design"), and the app generates a 5-year
   roadmap blending their academic strength with that interest — covering what
   electives to pick in Grades 11–12, which degree and entrance exams to target,
   which skills to build, and a realistic long-term career goal. If the student's
   interest doesn't obviously match their recommended stream, the AI explains how to
   pursue an interdisciplinary path instead of just ignoring the mismatch.

6. **Separately, there's a full quiz/assessment system.** The student picks a subject
   and difficulty level, and the AI generates a set of custom quiz questions on the
   spot. After answering, the app:
   - Scores the answers and breaks down performance **topic by topic** (not just a
     single overall score).
   - Generates a written summary of strengths/weaknesses.
   - Builds a 7-day study roadmap targeting the weak topics specifically.

7. **Voice-based answers are also supported.** Instead of just picking multiple-choice
   answers, a student can speak an explanation out loud. The AI compares what they
   said against the correct concept and scores it out of 100 based on accuracy, use of
   correct terminology, and clarity — with feedback on what was missed.

8. **Everything is saved to a history page**, where the student can look back at past
   assessments, scores, and roadmaps, with charts visualizing performance over time.

---

## Tech stack

**Backend**
- FastAPI (Python) — main API server
- MongoDB (via Motor, the async driver) — stores students, assessments, and results
- JWT (via `python-jose`) + `passlib`/bcrypt — authentication
- scikit-learn (Random Forest Regressor + Classifier) — the two-stage confidence →
  stream prediction pipeline
- Google Gemini API — marksheet OCR, quiz generation, explanation generation, voice
  answer evaluation, and roadmap generation
- LangChain / LangGraph — used to structure the multi-step AI pipelines (e.g., the
  quiz generation → evaluation → analysis flow is built as a small graph of steps)

**Frontend**
- React (with Vite)
- Pages for login/register, taking assessments, viewing predictions, and viewing
  history
- A performance chart component for visualizing past results

---

## Project structure (high level)

```
mp/
├── frontend/           React app (Vite)
│   └── src/
│       ├── pages/       Home, Predict, AssessmentPage, History, Login, Register
│       └── components/  AssessmentForm, QuestionCard, VoiceAssessment, PerformanceChart, etc.
└── ml/                  FastAPI backend
    ├── main.py            All API routes (auth, predict, assessments, history)
    ├── train_models.py    Trains the confidence + stream models
    ├── generate_data.py   Generates the synthetic training dataset
    ├── ai/
    │   ├── chains.py         AI explanation generator
    │   ├── roadmap_chain.py  AI career roadmap generator
    │   └── llm.py / prompts.py
    └── *.pkl               Saved, trained ML models
```

---

## Key API endpoints

| Endpoint | What it does |
|---|---|
| `POST /register`, `POST /login` | Account creation and authentication |
| `POST /predict` | Predict stream + confidence from manually entered scores |
| `POST /predict-from-marksheet` | Same, but scores are extracted from an uploaded marksheet image |
| `POST /assessment/start` | Generate a new AI-powered quiz |
| `POST /assessment/submit` | Submit answers, get scored + analyzed |
| `POST /roadmap/{assessment_id}` | Generate a personalized career roadmap |
| `GET /assessment/history` | View all past assessments |
