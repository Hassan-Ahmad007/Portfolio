const gh = "https://github.com/Hassan-Ahmad007";
export const me = {
  name: "Hassan Ahmad Dar", email: "hubutt0525@gmail.com", github: gh,
  formKey: "66bb09bc-1d95-4119-92a7-22fd9da98be8", // free access key from web3forms.com
  linkedin: "https://www.linkedin.com/in/hassan-ahmad-dar-a43719388/",
  photo: "/photo.jpg", cv: "/Hassan_Ahmad_CV.pdf",
};
const p = (name, repo, tags, text, stack, note, cert) => ({ name, url: `${gh}/${repo}`, tags, text, stack, note, cert });
export const projects = [
  p("PhishGuard", "PhishGuard", ["AI/ML"], "Offline phishing URL detector trained and evaluated on 410,173 URLs, using 23 lexical and domain features and a comparison of three models.", "Python, scikit-learn, Streamlit, Plotly, pytest", "Random Forest: 92.9% accuracy, 62.2% phishing recall, 1.3% false positives (held-out test)"),
  p("Supervisor Outreach Agent", "supervisor-outreach-agent", ["AI/ML","Full stack"], "Finds and ranks research supervisors for graduate applicants, streaming progress live and explaining each match.", "Next.js, TypeScript, FastAPI, Groq"),
  p("LegalAid Pakistan", "LegalAid-Pakistan", ["AI/ML"], "English and Urdu legal information assistant over five law books, with voice input and cited sources.", "LangChain, FAISS, Llama 3.3, Whisper, Gradio", "Top Performer, HEC Generative AI Hackathon"),
  p("VeriLex AI", "VeriLex-AI", ["Full stack","AI/ML"], "Contract review workspace that extracts PDF and DOCX text, then shows risks and obligations linked to evidence.", "React, Express, Gemini, Firebase"),
  p("Vision Draft", "VisionDraft-IBM-BOB-Hackathon", ["Full stack","AI/ML"], "Hackathon MVP that turns raw requirements into project plans, proposals and diagrams, with document chat.", "Next.js, FastAPI, pgvector, GPT-4o", "IBM BOB Hackathon", "https://drive.google.com/file/d/1jPYwYlMAeci2-ZyhXuZ90KFr9-SxWTLc/view"),
  p("AI Support Triage", "AI-support-Triage-HackerRank-hackathon", ["AI/ML"], "Classifies support tickets, applies a risk gate and drafts replies grounded in a support corpus.", "Python, FAISS, Groq", "Ranked 606th of 12,885 participants", "https://drive.google.com/file/d/1sveZSRVelUMfwKWH2Q_2bXSiywG4Z1FU/view"),
  p("Smart AI Tutor", "Study-Companion", ["AI/ML","Full stack"], "Educational assistant for document analysis, summaries, flashcards, quizzes and tutoring.", "React, TypeScript, Google Gemini", "AI Genesis Hackathon", "https://drive.google.com/file/d/12vGsXjrhwoOlHYDmVrGOp5KOegk8PrGm/view"),
  p("NetScope", "NetScope", ["Full stack"], "Authorized TCP port scanner with target validation, concurrent checks, a results dashboard and CSV export.", "React, TypeScript, FastAPI"),
  p("AI Customer Support Agent", "AI-customer-support-Agent", ["AI/ML"], "Demo support agent that searches company content, looks up sample orders and escalates to a person.", "CrewAI, Gemini, FAISS, Streamlit"),
  p("Multilingual Exam Assistant", "Multilingual-Ai-exam-assistant", ["AI/ML","Full stack"], "Answers academic questions in English, Urdu, Arabic and Turkish, with spoken replies.", "Flask, Gemini, ElevenLabs, JavaScript"),
];
export const fyp = {
  url: `${gh}/Smart-Vision-Aid-Integration`,
  name: "Smart Vision Aid",
  text: "An assistive system for visually impaired users that brings computer vision, voice control, GPS and sensors into one device, so everyday tasks need fewer separate tools.",
  points: [
    ["Voice control","Hands-free mode selection using Vosk speech recognition, with spoken replies."],
    ["Object detection","A camera and YOLOv8 identify objects around the user."],
    ["Reading mode","OpenCV checks the page is clear, Tesseract reads it and Gemini cleans the text."],
    ["Currency recognition","A custom-trained YOLO model recognizes Pakistani banknotes."],
    ["Navigation","GPS-based route guidance to a chosen destination."],
    ["Obstacle alerts","Ultrasonic sensors warn of obstacles through vibration and sound feedback."],
  ],
  stack: "Python, OpenCV, YOLOv8, Tesseract, Vosk, GPS, Arduino",
};
export const volunteer = [
  { role: "GenAI Instructor, Mentor and Judge", org: "Pak Angels, Generative and Agentic AI Training (Cohort 11, remote)", when: "Aug – Oct 2026",
    points: ["Taught RAG, AI agents and GenAI application development to 2,000+ students through hands-on projects.","Mentored student teams as they turned ideas into working AI applications.","Judged HEC hackathons, evaluating projects for technical merit and innovation."],
    links: [["Instructor certificate","https://drive.google.com/file/d/1ZdLTqRaNg7bGTSXRPeFg3hqUjJ-WhdCZ/view"],["Mentor and judge certificate","https://drive.google.com/file/d/13mBGcWZ-brd3QmODE086LOOkJBFr-SOZ/view"]] },
  { role: "Section Leader (Python Instructor)", org: "Stanford University, Code in Place (remote)", when: "Oct – Nov 2026",
    points: ["Selected to lead a section of Stanford’s six-week introductory Python course.","Ran weekly live online sessions for international students.","Helped learners build programming fundamentals and problem-solving skills through guided practice."],
    links: [["Certificate","https://drive.google.com/file/d/1AwyBF8STIw6k-fUf_kmGgaphczCSjAs3/view"]] },
  { role: "Python Trainer", org: "iCodeGuru, Santa Clara, California (remote)", when: "Apr – May 2026",
    points: ["Delivered a six-week beginner Python course to online learners.","Taught functions, loops, object-oriented programming and problem solving.","Used live interactive sessions and lecture slides."],
    links: [["Course materials","https://docs.google.com/spreadsheets/d/1mje2PnDxQUP3Ifer3b09XvIPfIT0vSDNMpo7PA6ZvR8/edit"]] },
];
export const skills = {
  "Programming": ["Python","C++","JavaScript","C#","SQL","Assembly"],
  "AI and machine learning": ["Scikit-learn","OpenCV","YOLOv8","LangChain","FAISS","Hugging Face","LLMs","RAG","AI agents"],
  "Full stack": ["React","Next.js","Node.js","FastAPI","Flask","Tailwind CSS","Bootstrap","HTML","CSS"],
  "Data and tools": ["MongoDB","MySQL","Git","GitHub","VS Code","Arduino"],
};
export const awards = [
  ["96th percentile, NSTC","Nationwide result in Pakistan’s skill test for final-year computing students.","https://drive.google.com/file/d/17SDTWZtx9YLEvcBfRiPTkBm9lNTXPPpT/view"],
  ["CS50x Puzzle Day 2026","Solved all 10 of Harvard’s puzzles, placing among the top positions.","https://drive.google.com/file/d/1xVTKztp0UpAVusfWuFTwV9E6J1FNXVZ2/view"],
  ["M(IT)² Winter Tournament","Placed 76th in the 2025–26 coding competition hosted by MIT.","https://drive.google.com/file/d/1XEx0LK6hsvpv0YNoHxvw9o06mIZBFKoV/view"],
  ["Aspire Leaders Program","Completed the leadership program led by Harvard faculty.","https://drive.google.com/file/d/1mXQlzTwxq-PdY7HEXWAsO9NYm1d-pNN1/view"],
];
export const education = [
  { degree: "BS Computer Science", school: "University of Sialkot", when: "2022 – 2026", score: "CGPA 3.81/4.00",
    points: ["Merit scholarship throughout the degree","Coursework: OOP, DSA, AI, Machine Learning, Natural Language Processing"],
    result: "https://drive.google.com/file/d/1LOo41Qh14w_pvJnjcbj-ahfdvyGq9UOm/view" },
  { degree: "Intermediate, FSc Pre-Engineering", school: "Superior College, Daska", when: "2020 – 2022", score: "890/1100 (81%)", points: ["Full scholarship"] },
  { degree: "Matriculation, Science", school: "Government High School, Daska", when: "2018 – 2020", score: "998/1100 (91%)", points: [] },
];
export const about = [
  "I’m Hassan Ahmad Dar, a Computer Science graduate from the University of Sialkot. I build software where AI does real work, from a phishing detector trained on hundreds of thousands of URLs to legal and support assistants that answer from source documents.",
  "My main focus is AI and machine learning: retrieval-augmented generation, AI agents, computer vision and classic ML. I’m also comfortable across the full stack, so I can take a model from a notebook to a usable product with React, Next.js, FastAPI or Flask.",
  "For my final year project I built Smart Vision Aid, which helps visually impaired people understand their surroundings. International hackathons have also taught me to scope a problem quickly and ship a working solution under a deadline.",
  "I’ve shared that knowledge internationally: teaching GenAI to 2,000+ students with Pak Angels, leading Python sections for Stanford’s Code in Place and training beginners with iCodeGuru.",
];