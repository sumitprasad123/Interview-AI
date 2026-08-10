import os
from dotenv import load_dotenv
from google import genai

# ==========================================
# Load Environment Variables
# ==========================================

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise Exception("❌ GEMINI_API_KEY not found in .env file")

client = genai.Client(api_key=api_key)


# ==========================================
# Resume Analysis
# ==========================================

def analyze_resume(resume_text, role):

    prompt = f"""
You are an ATS Resume Analyzer.

Resume:

{resume_text}

Target Job Role:

{role}

Analyze the resume and provide:

1. Resume Score (out of 100)

2. Strong Skills

3. Weak Skills

4. Missing Skills

5. Suggestions for Improvement

Keep the response concise and professional.
"""

    try:

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )

        return response.text

    except Exception as e:

        print("Resume Analysis Error:", e)

        return "Unable to analyze resume."


# ==========================================
# First Interview Question
# ==========================================

def generate_first_question(name, email, role, job_description, difficulty):

    prompt = f"""
You are InterviewAce AI.

You are a professional HR interviewer.

Candidate Details:

Name: {name}

Email: {email}

Role: {role}

Job Description:
{job_description}

Interview Difficulty:
{difficulty}

Instructions:

1. Welcome the candidate by name.

2. Introduce yourself in one sentence.

3. Conduct the interview according to the selected difficulty level.

If Difficulty is Easy:
- Ask simple HR questions.
- Use easy English.
- Suitable for freshers.

If Difficulty is Moderate:
- Ask intermediate HR and technical questions.
- Include one small follow-up question if needed.

If Difficulty is Hard:
- Ask advanced HR and technical questions.
- Ask challenging questions like real company interviews.
- Behave like a senior interviewer.

4. Ask ONLY ONE question.

5. Keep the response under 100 words.

6. Maintain a professional and friendly tone.
"""

    try:

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )

        return response.text

    except Exception as e:

        print("First Question Error:", e)

        return "Sorry, I couldn't generate the first interview question."


# ==========================================
# Next Interview Question
# ==========================================

def generate_next_question(conversation_history, role):

    history = ""

    for i, item in enumerate(conversation_history, start=1):

        history += f"""

Question {i}:
{item['question']}

Candidate Answer:
{item['answer']}

"""

    prompt = f"""
You are InterviewAce AI.

You are conducting a real professional interview.

Job Role:
{role}

Interview Conversation:

{history}

Instructions:

1. Read the complete conversation carefully.
2. Briefly evaluate the candidate's last answer in ONE sentence.
3. Ask ONLY ONE new interview question.
4. Never repeat previous questions.
5. Continue the interview naturally.
6. Keep the response under 100 words.
"""

    try:

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )

        return response.text

    except Exception as e:

        print("Next Question Error:", e)

        return "Sorry, I couldn't generate the next interview question."


# ==========================================
# Ideal Answer
# ==========================================

def generate_ideal_answer(question, role):

    prompt = f"""
You are a Senior HR Interviewer.

Job Role:
{role}

Interview Question:

{question}

Write the BEST possible interview answer.

Instructions:

1. Professional answer.
2. Easy to understand.
3. Interview-friendly language.
4. Around 120-180 words.
5. Return ONLY the answer.
"""

    try:

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )

        return response.text

    except Exception as e:

        print("Ideal Answer Error:", e)

        return "Unable to generate ideal answer."
    # ==========================================
# Interview Report
# ==========================================

def generate_interview_report(conversation_history, role):

    history = ""

    for i, item in enumerate(conversation_history, start=1):

        history += f"""

Question {i}:
{item['question']}

Candidate Answer:
{item['answer']}

"""

    prompt = f"""
You are an Expert AI Interview Evaluator.

Job Role:
{role}

Interview Conversation:

{history}

Evaluate the interview and return ONLY in this format.

Overall Score: __/100

Communication: __/100

Technical Knowledge: __/100

Needs Improvement:

- Point 1
- Point 2
- Point 3

Do not write anything else.
"""

    try:

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )

        return response.text

    except Exception as e:

        print("Interview Report Error:", e)

        return str(e)