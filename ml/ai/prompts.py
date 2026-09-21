# prompts.py
from langchain_core.prompts import ChatPromptTemplate

# Define the prompt with exactly the variable names you will pass
explanation_prompt = ChatPromptTemplate.from_template(
    """
You are a career guidance AI.

A student has the following scores:
{scores}

Predicted stream: {stream}
Confidence: {confidence}%

Explain why this stream is suitable for the student in simple language.
"""
)


ROADMAP_PROMPT = ChatPromptTemplate.from_template("""
You are an expert academic and career mentor.

A student has chosen the "{stream}" stream.

Their subject scores:
{scores}

Create a 2-year preparation roadmap after Class 10 with:
1. Clear phases (Foundation, Exploration, Preparation)
2. Key subjects to focus on
3. Important exams or milestones
4. Skills to build
5. Practical advice

Return the response in clean bullet points, student-friendly tone.
""")
