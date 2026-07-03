# 🚀 CareerPilot AI
### Multi-Agent Career Fit Analyzer & ATS Optimization Suite

<div align="center">

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js)
![Express](https://img.shields.io/badge/Express.js-Backend-000000?style=for-the-badge&logo=express)
![Vite](https://img.shields.io/badge/Vite-Frontend-646CFF?style=for-the-badge&logo=vite)
![Gemini AI](https://img.shields.io/badge/Gemini-Multi--Agent-4285F4?style=for-the-badge&logo=google)

### **AI-Powered Resume Analysis • ATS Optimization • Interview Coaching • Learning Roadmaps • Cover Letter Generation**

*A complete AI-powered career assistant built using cooperative Gemini AI agents.*

</div>

---

# 📖 Table of Contents

- Introduction
- Features
- System Architecture
- AI Workflow
- Technology Stack
- Project Structure
- Installation
- Environment Variables
- Running the Project
- Production Build
- AI Modules
- Export System
- Screens Overview
- Future Improvements
- Contributing
- License

---

# 🌟 Introduction

CareerPilot AI is an intelligent full-stack web application that helps job seekers optimize their resumes, prepare for interviews, improve ATS compatibility, identify skill gaps, and generate personalized cover letters.

Instead of relying on a single AI prompt, CareerPilot AI uses **six specialized AI agents** working together to perform a comprehensive career evaluation.

The application analyzes:

- Resume
- Target Job Title
- Job Description

and produces an in-depth report that assists candidates throughout their job search journey.

---

# ✨ Features

## 🎯 Executive Resume Analysis

- Overall Career Fit Score
- Resume Strengths
- Weaknesses
- Hiring Probability
- 3-Month Improvement Strategy

---

## 📄 ATS Compatibility Checker

Detects common ATS issues including:

- Tables
- Images
- Incorrect formatting
- Missing sections
- Contact issues
- File structure
- Parsing problems

Outputs:

- ATS Score
- ATS Recommendations
- Formatting Improvements

---

## 🔍 Keyword Matching

Compares resume against Job Description.

Provides:

- Matching Keywords
- Missing Keywords
- Skill Gap Analysis
- Recruiter Discoverability Score

---

## 📚 Personalized Learning Roadmap

Identifies missing skills and recommends:

- Coursera
- Udemy
- edX
- YouTube

Also creates a structured learning timeline.

---

## 🎤 Interactive Mock Interview

Generates contextual interview questions.

Each submitted answer receives:

- Score (1-10)
- Strength Analysis
- Weakness Analysis
- Suggested Professional Vocabulary
- Improved Answer Tips

---

## ✍️ AI Cover Letter Generator

Creates highly personalized cover letters.

Includes an AI Co-Writer capable of refining the letter using prompts such as:

> Make it more professional

> Emphasize leadership

> Highlight Agile experience

> More concise

---

# 🏗️ System Architecture

```mermaid
graph TD

A[Candidate Uploads Resume]
A --> B[Enter Target Job]
B --> C[AI Orchestration Engine]

C --> D1[Executive Summary Agent]
C --> D2[ATS Analyzer Agent]
C --> D3[Keyword Matching Agent]
C --> D4[Learning Roadmap Agent]
C --> D5[Interview Coach Agent]
C --> D6[Cover Letter Agent]

D1 --> E[Unified Career Report]
D2 --> E
D3 --> E
D4 --> E
D5 --> E
D6 --> E

E --> F[Interactive Dashboard]
F --> G[Export HTML]
F --> H[Print PDF]
F --> I[Markdown Export]
```

---

# 🤖 Multi-Agent Workflow

```mermaid
flowchart LR

Resume --> AI

JobDescription --> AI

AI --> ExecutiveSummary

AI --> ATS

AI --> Keywords

AI --> Roadmap

AI --> Interview

AI --> CoverLetter

ExecutiveSummary --> FinalReport

ATS --> FinalReport

Keywords --> FinalReport

Roadmap --> FinalReport

Interview --> FinalReport

CoverLetter --> FinalReport
```

---

# 🎤 Interactive Interview Workflow

```mermaid
graph TD

A[Generate Question]

A --> B[Candidate Writes Answer]

B --> C[Submit]

C --> D[Gemini Evaluates]

D --> E[Score /10]

D --> F[Strengths]

D --> G[Weaknesses]

D --> H[Professional Vocabulary]

H --> I[Retry Interview]
```

---

# 📄 Resume Analysis Workflow

```mermaid
sequenceDiagram

participant User

participant Frontend

participant Backend

participant Gemini

User->>Frontend: Upload Resume

Frontend->>Backend: Resume + Job Description

Backend->>Gemini: Run Multi-Agent Prompts

Gemini-->>Backend: Structured JSON

Backend-->>Frontend: Analysis Report

Frontend-->>User: Interactive Dashboard
```

---

# 📤 Export Workflow

```mermaid
graph LR

Dashboard

Dashboard --> PDF

Dashboard --> HTML

Dashboard --> Markdown

PDF --> BrowserPrint

HTML --> Download

Markdown --> Archive
```

---

# 💻 Technology Stack

## Frontend

- React
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Vite

---

## Backend

- Node.js
- Express

---

## AI

- Google Gemini API

---

## Development

- TypeScript
- ESLint
- Vite
- npm

---

# 📂 Project Structure

```
CareerPilot-AI
│
├── assets/
│
├── dist/
│
├── src/
│   ├── components/
│   │   ├── ExecutiveSummaryTab.tsx
│   │   ├── AtsScoringTab.tsx
│   │   ├── JobMatchTab.tsx
│   │   ├── LearningRoadmapTab.tsx
│   │   ├── MockInterviewTab.tsx
│   │   ├── CoverLetterTab.tsx
│   │   ├── ResumeUploader.tsx
│   │   └── ReportDashboard.tsx
│   │
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   ├── sampleData.ts
│   └── types.ts
│
├── server.ts
├── package.json
├── vite.config.ts
├── tsconfig.json
├── metadata.json
└── .env.example
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/MVM1011/CareerPilot-AI.git

cd CareerPilot-AI
```

---

## Install Dependencies

```bash
npm install
```

---

# 🔑 Environment Variables

Create a `.env` file.

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

---

# ▶️ Running Locally

Development

```bash
npm run dev
```

Application

```
http://localhost:3000
```

---

# 🚀 Production Build

```bash
npm run build
```

Run

```bash
npm run start
```

---

# 🧠 AI Modules

## 1️⃣ Executive Summary Agent

Produces

- Overall Score
- Resume Evaluation
- Hiring Potential
- Career Strategy

---

## 2️⃣ ATS Agent

Produces

- ATS Score
- Parsing Issues
- Formatting Fixes

---

## 3️⃣ Keyword Agent

Produces

- Missing Keywords
- Matching Skills
- Recruiter Optimization

---

## 4️⃣ Learning Agent

Produces

- Skill Gap Analysis
- Learning Timeline
- Course Recommendations

---

## 5️⃣ Interview Agent

Produces

- Technical Questions
- HR Questions
- Evaluation
- Scoring
- Feedback

---

## 6️⃣ Cover Letter Agent

Produces

- Personalized Cover Letter

Supports

- AI Refinement
- Tone Editing
- Dynamic Regeneration

---

# 📊 Dashboard Overview

The report dashboard contains

✅ Executive Summary

✅ ATS Report

✅ Keyword Match

✅ Learning Roadmap

✅ Interview Practice

✅ Cover Letter

All modules are fully interactive.

---

# 📤 Export Options

CareerPilot AI supports

- Printable PDF
- Standalone HTML
- Markdown

No external dependency is required for exported reports.

---

# 🛣️ Future Improvements

- Resume Version History
- LinkedIn Profile Import
- GitHub Profile Analysis
- AI Resume Builder
- Portfolio Review
- Coding Interview Simulator
- HR Chatbot
- Company Specific Interview Preparation
- Recruiter Dashboard
- Job Recommendation Engine
- Salary Prediction
- Multi-language Resume Support

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository

2. Create a feature branch

```bash
git checkout -b feature/new-feature
```

3. Commit

```bash
git commit -m "Added new feature"
```

4. Push

```bash
git push origin feature/new-feature
```

5. Open a Pull Request

---

# ⭐ Support

If you found this project useful,

please consider giving it a ⭐ on GitHub.

It motivates further development.

---

# 📜 License

This project is licensed under the MIT License.

---

<div align="center">

## 🚀 CareerPilot AI

### Intelligent Resume Analysis Powered by Cooperative Gemini AI Agents

**Analyze. Improve. Prepare. Get Hired.**

Made with ❤️ using React, TypeScript, Express & Gemini AI.

</div>