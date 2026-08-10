import os
import fitz  # PyMuPDF


def extract_resume_text(resume_file):

    try:

        if resume_file is None:
            return "No resume uploaded"

        upload_folder = "uploads"
        os.makedirs(upload_folder, exist_ok=True)

        file_path = os.path.join(upload_folder, resume_file.filename)

        resume_file.save(file_path)

        text = ""

        # Open PDF safely
        with fitz.open(file_path) as pdf:

            for page in pdf:
                text += page.get_text()

        # Agar empty text ho
        if not text.strip():
            return "Could not extract text from resume"

        return text

    except Exception as e:

        print("Resume Extraction Error:", e)

        return "Error reading resume file"