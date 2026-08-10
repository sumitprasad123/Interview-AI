# 🚀 InterviewAce AI - Installation & Setup Guide

This guide explains how to set up and run the InterviewAce AI project on your local machine.

---

# Prerequisites

Before running the project, make sure the following software is installed:

- Python 3.11 or later
- Git
- Visual Studio Code
- Google Gemini API Key
- Modern Web Browser (Google Chrome Recommended)

---

# Clone the Repository

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/InterviewAce-AI.git
```

Move into the project directory.

```bash
cd InterviewAce-AI
```

---

# Create a Virtual Environment

Windows

```bash
python -m venv venv
```

---

# Activate the Virtual Environment

Windows

```bash
venv\Scripts\activate
```

---

# Install Required Libraries

```bash
pip install -r requirements.txt
```

---

# Create Environment File

Create a file named:

```
.env
```

Add your Gemini API Key.

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

---

# Run the Application

```bash
python app.py
```

---

# Open in Browser

```
http://127.0.0.1:5000
```

---

# Required Python Libraries

- Flask
- google-generativeai
- python-dotenv
- PyPDF2
- pdfplumber
- python-docx

Install them using:

```bash
pip install -r requirements.txt
```

---

# Project Structure

```
InterviewAce-AI/
│
├── services/
├── static/
│   ├── css/
│   ├── js/
│
├── templates/
├── uploads/
├── app.py
├── requirements.txt
├── README.md
├── INSTALLATION.md
├── .env.example
└── .gitignore
```

---

# Technologies Used

## Frontend

- HTML5
- CSS3
- JavaScript

## Backend

- Python
- Flask

## Artificial Intelligence

- Google Gemini AI

## Browser APIs

- Web Speech API
- Speech Synthesis API
- MediaDevices API (Webcam)

## PDF Generation

- jsPDF

---

# Troubleshooting

### ModuleNotFoundError

Run:

```bash
pip install -r requirements.txt
```

---

### Invalid Gemini API Key

Check your `.env` file and verify that the API key is correct.

---

### Webcam Not Working

Allow camera permission in your browser.

---

### Speech Recognition Not Working

Use Google Chrome and allow microphone access.

---

### Flask Server Not Starting

Check that the virtual environment is activated before running:

```bash
python app.py
```

---

# Author

**Sumit Prasad **

InterviewAce AI Project

Python | Flask | Google Gemini AI