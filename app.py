from flask import Flask, render_template, request, jsonify

from services.gemini_service import (
    generate_first_question,
    generate_next_question,
    generate_ideal_answer,
    analyze_resume,
    generate_interview_report
)

from services.resume_service import extract_resume_text

# ==========================================
# Flask App
# ==========================================

app = Flask(__name__)

# ==========================================
# Interview Memory
# ==========================================

conversation_history = []
ideal_answers = []
question_count = 0
resume_analysis = ""

MAX_QUESTIONS = 5


# ==========================================
# Home
# ==========================================

@app.route("/")
def home():
    return render_template("index.html")


# ==========================================
# Start Interview
# ==========================================

@app.route("/start", methods=["POST"])
def start():

    global conversation_history
    global ideal_answers
    global question_count
    global resume_analysis

    # Reset Interview
    conversation_history = []
    ideal_answers = []
    question_count = 1

    # Candidate Details
    name = request.form.get("name")
    email = request.form.get("email")
    role = request.form.get("role")
    job_description = request.form.get("jobDescription")
    difficulty = request.form.get("difficulty")

    # Resume
    resume = request.files.get("resume")
    resume_text = extract_resume_text(resume)

    # Resume Analysis
    resume_analysis = analyze_resume(
        resume_text,
        role
    )

    # First Question
    first_question = generate_first_question(
        name=name,
        email=email,
        role=role,
        job_description=job_description,
        difficulty=difficulty
    )

    # Save Conversation
    conversation_history.append({
        "question": first_question,
        "answer": ""
    })

    return jsonify({
        "success": True,
        "resume_analysis": resume_analysis,
        "question": first_question,
        "question_number": question_count,
        "max_questions": MAX_QUESTIONS
    })


# ==========================================
# Next Interview Question
# ==========================================

@app.route("/next-question", methods=["POST"])
def next_question():

    global conversation_history
    global ideal_answers
    global question_count
    global resume_analysis

    data = request.get_json()

    answer = data.get("answer")
    role = data.get("role")

    # Save Candidate Answer
    if conversation_history:

        conversation_history[-1]["answer"] = answer

        current_question = conversation_history[-1]["question"]

        ideal_answer = generate_ideal_answer(
            current_question,
            role
        )

        ideal_answers.append({
            "question": current_question,
            "ideal_answer": ideal_answer
        })

    # Interview Finished
    if question_count >= MAX_QUESTIONS:

        interview_report = generate_interview_report(
            conversation_history,
            role
        )

        return jsonify({
    "finished": True,
    "question": "🎉 Interview Completed! Thank you for attending the interview.",

    "ideal_answers": ideal_answers,

    "interview_report": interview_report,

    "resume_analysis": resume_analysis,

    "question_number": MAX_QUESTIONS,

    "max_questions": MAX_QUESTIONS,

    "total_questions": MAX_QUESTIONS
})

    # Generate Next Question
    next_question = generate_next_question(
        conversation_history,
        role
    )

    question_count += 1

    conversation_history.append({
        "question": next_question,
        "answer": ""
    })

    return jsonify({
        "finished": False,
        "question": next_question,
        "question_number": question_count,
        "max_questions": MAX_QUESTIONS
    })


# ==========================================
# Test API
# ==========================================

@app.route("/test")
def test():

    return jsonify({
        "status": "success",
        "message": "InterviewAce AI Backend Running Successfully"
    })


# ==========================================
# Run App
# ==========================================

if __name__ == "__main__":
    app.run(debug=True)