// ========================================
// 📷 Webcam
// ========================================

const video = document.getElementById("webcam");

async function startCamera() {

    try {

        const stream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: false
        });

        video.srcObject = stream;

    } catch (error) {

        console.log(error);

    }

}

startCamera();


// ========================================
// 💬 Chat
// ========================================

const chatBox = document.getElementById("chatBox");

function addAIMessage(message){

    chatBox.innerHTML += `
        <div class="ai-message">
            🤖 <b>InterviewAce AI</b><br><br>
            ${message}
        </div>
    `;

    chatBox.scrollTop = chatBox.scrollHeight;

}

function addUserMessage(message){

    chatBox.innerHTML += `
        <div class="user-message">
            👤 <b>You</b><br><br>
            ${message}
        </div>
    `;

    chatBox.scrollTop = chatBox.scrollHeight;

}


// ========================================
// 🎤 Speech Recognition
// ========================================

const micBtn = document.getElementById("micBtn");

let recognition = null;

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (SpeechRecognition){

    recognition = new SpeechRecognition();

    recognition.lang = "en-US";

    recognition.interimResults = false;

    recognition.continuous = false;

}


// ========================================
// 🔊 AI Voice
// ========================================

function speak(text){

    window.speechSynthesis.cancel();

    const avatar = document.querySelector(".ai-avatar");

    avatar.classList.add("ai-speaking");

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = "en-US";
    speech.rate = 1;
    speech.pitch = 1;

    speech.onend = ()=>{

        avatar.classList.remove("ai-speaking");

        // Auto Start Mic
        if(recognition && !micBtn.disabled){

    setTimeout(()=>{

        micBtn.innerHTML = "🎙 Listening...";

        recognition.start();

    },500);

}

    };

    window.speechSynthesis.speak(speech);

}


// ========================================
// 🚀 Start Interview
// ========================================

const form = document.getElementById("interviewForm");

form.addEventListener("submit", async function(e){

    e.preventDefault();

    const aiText = document.getElementById("aiText");

    const resumeBox = document.getElementById("resumeAnalysis");

    aiText.innerHTML = "🤖 AI is analyzing your resume...";

    console.log(aiText);
console.log(resumeBox);
console.log(chatBox);
console.log(document.getElementById("idealAnswers"));

    chatBox.innerHTML = "";
    document.getElementById("idealAnswers").innerHTML = "";

    const formData = new FormData(form);

    try{

        const response = await fetch("/start",{

            method:"POST",

            body:formData

        });

        const data = await response.json();
        console.log(response.status);
console.log(data);

        aiText.innerHTML = data.question;
        document.getElementById("questionCounter").innerHTML =
        `Question ${data.question_number} / ${data.max_questions}`;
        const progress =
        (data.question_number / data.max_questions) * 100;

        document.getElementById("progressBar").style.width =
        progress + "%";

        document.querySelector(".ai-card").style.display = "block";
        document.querySelector(".answer-section").style.display = "block";
        document.getElementById("micBtn").style.display = "block";
        document.getElementById("candidateAnswer").style.display = "block";
        document.getElementById("submitAnswerBtn").style.display = "block";

        resumeBox.innerHTML = `
            <h3>📄 Resume Analysis</h3>
            <pre>${data.resume_analysis}</pre>
        `;
        
        addAIMessage(data.question);

        speak(data.question);

    }

    catch(error){

        console.log(error);

        aiText.innerHTML="❌ Failed to connect AI.";

    }

});


// ========================================
// 🎙 Mic Button
// ========================================

if(recognition){

    micBtn.onclick = ()=>{

        micBtn.innerHTML="🎙 Listening...";

        recognition.start();

    };

}


// ========================================
// 🎤 User Answer
// ========================================

if(recognition){

recognition.onresult = async(event)=>{

    const answer = event.results[0][0].transcript;

    addUserMessage(answer);

    micBtn.innerHTML="🎤 Start Speaking";

    document.getElementById("aiText").innerHTML="🤖 AI is thinking...";

    try{

        const response = await fetch("/next-question",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                answer:answer,

                role:document.querySelector('input[name="role"]').value

            })

        });
        const data = await response.json();

        if(data.finished){

    document.getElementById("aiText").innerHTML = data.question;
    document.getElementById("questionCounter").innerHTML =
    `Question ${data.question_number} / ${data.max_questions}`;
    document.getElementById("progressBar").style.width = "100%";

    addAIMessage(data.question);

    speak(data.question);

    micBtn.disabled = true;

    // Show Ideal Answers
    const idealBox = document.getElementById("idealAnswers");

    idealBox.innerHTML = `
        <h2>📘 Ideal Interview Answers</h2>
    `;

    data.ideal_answers.forEach((item,index)=>{

        idealBox.innerHTML += `
            <div class="answer-card">

                <h3>Question ${index+1}</h3>

                <strong>${item.question}</strong>

               <p>${item.ideal_answer}</p>

            </div>
        `;

    });
    // Show Interview Report
    const resumeAnalysis = data.resume_analysis;
    window.resumeAnalysis = data.resume_analysis;
const report = data.interview_report;
console.log(report);

const lines = report.split("\n");

const overall =
    (lines.find(line => line.includes("Overall Score")) || "--")
    .replace("Overall Score:", "")
    .trim();

const communication =
    (lines.find(line => line.includes("Communication")) || "--")
    .replace("Communication:", "")
    .trim();

const technical =
    (lines.find(line => line.includes("Technical Knowledge")) || "--")
    .replace("Technical Knowledge:", "")
    .trim();

const improvement =
    report.substring(report.indexOf("Needs Improvement"));

const reportBox = document.getElementById("interviewReport");

reportBox.innerHTML = `
<h2>🎯 AI Interview Report</h2>

<div class="report-grid">

    <div class="report-card">
        <h3>Overall Score</h3>
        <h3>${overall}</h3>
    </div>

    <div class="report-card">
        <h3>Communication</h3>
        <h3>${communication}</h3>
    </div>

    <div class="report-card">
        <h3>Technical Knowledge</h3>
        <h3>${technical}</h3>
    </div>

</div>

<div class="improvement-box">

    <h3>📈 Needs Improvement</h3>

    <pre>${improvement}</pre>

</div>
`;
    return;

}

        document.getElementById("aiText").innerHTML=data.question;

        addAIMessage(data.question);

        speak(data.question);

    }

    catch(error){

        console.log(error);

    }

};

recognition.onerror = ()=>{

    micBtn.innerHTML="🎤 Start Speaking";

};

}   
// ==============================
// Submit Answer
// ==============================

document.getElementById("submitAnswerBtn").addEventListener("click", submitAnswer);

async function submitAnswer() {

    const answerBox = document.getElementById("candidateAnswer");
    const aiText = document.getElementById("aiText");

    const answer = answerBox.value.trim();

        if (answer === "") {

            alert("Please enter your answer.");

            return;

        }

    aiText.innerHTML = "🤖 AI is thinking...";

    try {

        const response = await fetch("/next-question", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                answer: answer,

                role: document.querySelector("input[name='role']").value

            })

        });

const data = await response.json();

aiText.innerHTML = data.question;

// Update Question Counter
document.getElementById("questionCounter").innerHTML =
`Question ${data.question_number} / ${data.max_questions}`;
const progress =
(data.question_number / data.max_questions) * 100;

document.getElementById("progressBar").style.width =
progress + "%";

answerBox.value = "";
    }

    catch(error){

        console.log(error);

        aiText.innerHTML = "❌ Failed to connect AI.";

    }

}
// ========================================
// 📄 Download Interview Report PDF
// ========================================

document.getElementById("downloadReportBtn").addEventListener("click", function () {

    const report = document.getElementById("interviewReport").innerText;
    const overall =
report.match(/Overall Score\s*([\d/]+)/)?.[1] || "--";

const communication =
report.match(/Communication\s*([\d/]+)/)?.[1] || "--";

const technical =
report.match(/Technical Knowledge\s*([\d/]+)/)?.[1] || "--";

const improvementMatch = report.match(
    /Needs Improvement:?\s*([\s\S]*)/
);

const improvement = improvementMatch
    ? improvementMatch[1].trim()
    : "No suggestions available.";
    if(report.trim() === ""){

        alert("Please complete the interview first.");

        return;

    }

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();


    // ==========================
// PDF Title
// ==========================

doc.setFillColor(32, 44, 78);
doc.rect(0, 0, 210, 30, "F");

doc.setTextColor(255,255,255);
doc.setFont("helvetica","bold");
doc.setFontSize(22);

doc.text("InterviewAce AI",105,14,{align:"center"});

doc.setFontSize(12);
doc.text("Professional Interview Report",105,22,{align:"center"});

// Reset Color
doc.setTextColor(0,0,0);

// ==========================
// Candidate Details
// ==========================

let y = 42;

doc.setFontSize(16);
doc.setFont("helvetica","bold");
doc.text("Candidate Details",20,y);

y += 10;

doc.setFontSize(12);
doc.setFont("helvetica","normal");

doc.text("Candidate Name :",20,y);
doc.text(document.getElementById("name").value,75,y);

y += 8;

doc.text("Job Role :",20,y);
doc.text(document.querySelector('input[name="role"]').value,75,y);

y += 8;

doc.text("Date :",20,y);
doc.text(new Date().toLocaleDateString(),75,y);

y += 15;

    // ==========================
// Interview Scores
// ==========================

doc.setFont("helvetica","bold");
doc.setFontSize(16);

doc.text("Interview Performance",20,y);

y += 10;

doc.setDrawColor(220);
doc.line(20,y,190,y);

y += 10;

doc.setFontSize(13);

doc.text("Overall Score",20,y);
doc.text(overall,150,y);

y += 10;

doc.text("Communication",20,y);
doc.text(communication,150,y);

y += 10;

doc.text("Technical Knowledge",20,y);
doc.text(technical,150,y);

y += 15;

// ==========================
// Needs Improvement
// ==========================

doc.setFont("helvetica","bold");
doc.setFontSize(16);

doc.text("Needs Improvement",20,y);

y += 10;

doc.setFont("helvetica","normal");
doc.setFontSize(12);

const improvementLines =
doc.splitTextToSize(improvement,170);

doc.text(improvementLines,20,y);

y += improvementLines.length*7+10;

// ==========================
// Resume Summary
// ==========================

doc.setFont("helvetica","bold");
doc.setFontSize(16);

doc.text("Resume Summary",20,y);

y += 10;

doc.setFont("helvetica","normal");
doc.setFontSize(11);

const resumeLines = doc.splitTextToSize(
    window.resumeAnalysis || "",
    170
);

resumeLines.forEach(line => {

    // Agar page bhar gaya ho
    if (y > 260) {

        doc.addPage();

        y = 20;

    }

    doc.text(line, 20, y);

    y += 7;

});// ==========================
// Add New Page if Needed
// ==========================

if (y > 240) {

    doc.addPage();

    y = 20;

}

y += resumeLines.length*6+10;

// ==========================
// Footer
// ==========================

doc.setDrawColor(180);
doc.line(20,280,190,280);

doc.setFontSize(10);

doc.text(
"Generated by InterviewAce AI",
105,
287,
{align:"center"}
);

doc.save("Interview_Report.pdf");
});