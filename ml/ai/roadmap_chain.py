# from .llm import get_llm
# from .prompts import ROADMAP_PROMPT

# def generate_roadmap(scores: dict, stream: str):
#     llm = get_llm()

#     prompt = ROADMAP_PROMPT.format(
#         scores=scores,
#         stream=stream
#     )

#     response = llm.invoke(prompt)
#     return response.content


# def generate_roadmap_image_prompt(stream: str):
#     return f"""
# Create a clean educational infographic showing a 2-year roadmap
# for a student choosing the {stream} stream after Class 10.

# Include:
# - Timeline layout
# - Study phases
# - Exams and milestones
# - Skills development
# - Student-friendly design
# - Soft colors, modern flat illustration style

# No text-heavy design. Educational and motivational.
# """




import os
from google import genai

# Use the same Model ID as your main.py for consistency
MODEL_ID = "gemini-2.5-flash-lite"
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

def generate_roadmap(scores: dict, stream: str, interest: str):
    """
    Generates a personalized 5-year career roadmap blending 
    academic aptitude with personal interest.
    """
    prompt = f"""
    You are an AI Career Strategist. Create a detailed career roadmap for a student.

    INPUT DATA:
    - Predicted Academic Stream: {stream}
    - Domain Performance: {scores}
    - Student's Personal Interest: {interest}

    YOUR GOAL:
    Create a bridge between their academic strengths ({stream}) and their passion ({interest}). 
    If they don't seem to align (e.g., Stream is Humanities but Interest is Robotics), 
    explain how they can pursue a 'Non-Traditional' or 'Interdisciplinary' path.

    OUTPUT STRUCTURE:
    1. THE VISION: A 2-sentence summary of how their aptitude and passion can create a unique career.
    2. PHASE 1 (Grade 11-12): Specific electives and extracurriculars to focus on.
    3. PHASE 2 (Higher Ed): Degree names (e.g., B.Tech, B.Des, B.Com) and top entrance exams.
    4. SKILL STACK: 3 specific technical skills and 2 soft skills they need to master.
    5. THE ULTIMATE GOAL: A potential high-level job role for them in 5-7 years.

    Tone: Encouraging, professional, and strategic.
    """

    response = client.models.generate_content(model=MODEL_ID, contents=prompt)
    return response.text


def generate_roadmap_image_prompt(stream: str, interest: str):
    """
    Creates a prompt for an AI image generator to visualize the roadmap.
    """
    return f"""
    A high-quality, modern 3D isometric infographic of a career journey. 
    The path starts from a school building labeled '10th Grade' and winds upward 
    towards a futuristic icon representing '{interest}'. 
    Along the path, there are milestones related to the '{stream}' stream. 
    Style: Clean, professional, vibrant teal and navy blue color palette, 
    soft lighting, 4k resolution, educational and motivational atmosphere.
    """