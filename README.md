# CareerPilot AI 🚀
### Multi-Agent Career Fit Analyzer & ATS Optimization Suite

CareerPilot AI is a high-performance, full-stack, intelligent application designed to guide job seekers from resume analysis to interview preparation and offer. Powered by cooperative Gemini multi-agent systems, the app performs a deep 6-dimension evaluation of a candidate's resume against any target job title and description.

---

## 🗺️ System Architecture & Workflow Diagrams

To help you understand how CareerPilot AI processes resumes, handles interactive mock interviews, and runs the co-writer refinement, here are the system architecture and process workflows.

### 1. Multi-Agent Analysis Pipeline (Core Coreograph)
When a candidate submits their Resume and Target Job Title/Description, a parallel/sequential multi-agent orchestration is triggered. Here is the process flow:

```mermaid
graph TD
    A[Candidate Inputs] -->|Resume PDF/Text & Job Desc| B[AI Orchestration Engine]
    B --> C1[Agent 1: Executive Summary]
    B --> C2[Agent 2: ATS Score & Audit]
    B --> C3[Agent 3: Keyword Matcher]
    B --> C4[Agent 4: Curriculum Designer]
    B --> C5[Agent 5: Interview Trainer]
    B --> C6[Agent 6: Letter Co-Writer]
    
    C1 -->|Fit Evaluation & Strategy| D[Consolidated Career Report]
    C2 -->|Formatting & Structural Tips| D
    C3 -->|Taxonomy & Skill Alignment| D
    C4 -->|Course Curations & Roadmap| D
    C5 -->|Custom Question Generators| D
    C6 -->|Custom Tailwind Cover Letter| D
    
    D --> E[Interactive UI Dashboard]
```

### 2. Interactive Mock Interview Loop
The Trainer Agent generates highly contextual questions. When a user submits an answer, the evaluation loop scores it:

```mermaid
graph LR
    A[Select Question] --> B[Draft Practice Response]
    B --> C[Click 'Submit for Scoring']
    C --> D[AI Coach Evaluates Answer]
    D -->|Score 1-10 & Feedback| E[Display Strengths & Growth Areas]
    D -->|Suggested Terminology| F[Display Professional Phrase Suggestions]
    E --> G[Refine & Retake Interview]
    F --> G
```

### 3. Full-Stack Data Flow & Exports
Here is how the application runs and enables full-integrity exports:

```mermaid
sequenceDiagram
    participant User as Job Seeker (Browser)
    participant Server as Express Server (Node.js)
    participant Gemini as Gemini Pro API (Server-Side)
    
    User->>Server: Submit Resume + Job Parameters
    Server->>Gemini: Run 6 cooperative Agent prompts
    Gemini-->>Server: JSON Structured Payload
    Server-->>User: Beautiful Dark-themed Report Dashboard
    
    Note over User: User explores and interacts
    User->>User: Launch 'Export Report' Modal
    alt Open Standalone Tab
        User->>User: Triggers Browser Native PDF Engine (Ctrl+P)
    else Download Standalone HTML
        User->>User: Downloads self-contained styled HTML document
    else Download Markdown File
        User->>User: Downloads clean formatted README-style .md archive
    end
```

---

## ✨ Key Features & Capabilities

CareerPilot AI consists of six advanced interactive modules styled with a gorgeous, premium **Cosmic Dark Slate Theme** and smooth **framer-motion** micro-interactions:

1. **Executive Summary**: Provides an instant Overall Fit Score (0-100), standout resume strengths, critical growth areas, and an actionable 3-month strategic preparation plan.
2. **ATS Compatibility Checker**: Audits the physical structure of your resume for common parser issues (e.g., table cells, missing contact headers, invalid dates) and rates overall compatibility.
3. **Keyword Matching & Taxonomy**: Visualizes matched skills and flags crucial job description keywords missing from your resume to maximize recruiter discoverability.
4. **Learning Roadmap**: Highlights the precise skill gaps and curates step-by-step online learning resources (from Coursera, Udemy, edX, and YouTube) to bridge them.
5. **Interactive Mock Interview Panel**: Simulates an actual recruiter screen. Answer 5 targeted job-specific questions, and receive instant numerical grading (out of 10) along with strengths, development feedback, and professional vocabulary recommendations.
6. **Tailored Cover Letter Assistant**: Generates a stunning cover letter matching the target job perfectly. Use the **AI Refinement Co-Writer** to adjust the tone (e.g., "more casual," "emphasize Scrum credentials") dynamically.

---

## 📂 Project Structure

The project has been architected to separate layout presentation, data layer, and server API cleanly:

```
├── assets/                  # Public visual design assets and icons
├── dist/                    # Compiled production build output
├── src/
│   ├── components/
│   │   ├── ExecutiveSummaryTab.tsx  # Executive analysis view
│   │   ├── AtsScoringTab.tsx        # ATS compatibility audit
│   │   ├── JobMatchTab.tsx          # Keyword mapping and skill gaps
│   │   ├── LearningRoadmapTab.tsx   # Course recommendations & timelines
│   │   ├── MockInterviewTab.tsx     # Interactive Q&A and AI scorer
│   │   ├── CoverLetterTab.tsx       # Editable letter & AI Co-Writer
│   │   ├── ResumeUploader.tsx       # First-page clean upload workspace
│   │   └── ReportDashboard.tsx      # Main application workspace and PDF/HTML exporter
│   ├── App.tsx              # Application entry point & screen state manager
│   ├── index.css            # Global CSS including Tailwind @import
│   ├── main.tsx             # React runtime renderer
│   ├── sampleData.ts        # Built-in mock data for fast demonstrations
│   └── types.ts             # Strict TypeScript types for agent responses
├── .env.example             # Documented secret variables
├── index.html               # Main index HTML
├── metadata.json            # AI Studio applet configuration metadata
├── package.json             # Build commands and strict dependencies
├── server.ts                # Express backend proxy for secure Gemini API calls
├── tsconfig.json            # TypeScript build rules
└── vite.config.ts           # Vite Bundler with custom Tailwind CSS V4 configuration
```

---

## 🛠️ Step-by-Step Local Run Instructions

If you wish to download this codebase as a ZIP and run it on your own machine (Windows, Mac, or Linux):

### Prerequisites
- Make sure you have [Node.js (v18+)](https://nodejs.org/) installed.
- Ensure you have a **Gemini API Key**.

### 1. Extract the Application
Unzip the files to any local folder, e.g., `C:\Users\YourName\Documents\CareerPilot`.

### 2. Install Dependencies
Open your terminal inside the folder and run:
```bash
npm install
```

### 3. Configure the Environment
Create a `.env` file in the root directory and add your Gemini API key:
```env
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

### 4. Launch in Development Mode
Start the full-stack development server:
```bash
npm run dev
```
Open your browser to `http://localhost:3000`. You will see the complete application running locally!

### 5. Compile for Production
To bundle the frontend and compile the backend into a high-performance single-file Node server:
```bash
npm run build
npm run start
```

---

## 🐙 Step-by-Step GitHub Push Guide

To host this repository under your GitHub account (`https://github.com/MVM1011/CareerPilot-AI`), follow these quick terminal steps.

### Step 1: Create a Repository on GitHub
1. Open your browser and go to: [https://github.com/new](https://github.com/new).
2. Set the repository name to: **`CareerPilot-AI`**.
3. Set the repository to **Public** (or Private if you prefer).
4. **Important**: Do NOT check "Add a README", "Add .gitignore", or "Choose a license". We already have all of these beautifully configured in our code!
5. Click **Create repository**.

### Step 2: Initialize Git and Commit Code Locally
Open your terminal in the root folder of the extracted project and run:

```bash
# 1. Initialize local git repository
git init -b main

# 2. Add all source files to staging (automatically ignores node_modules and dist via .gitignore)
git add .

# 3. Create your first commit
git commit -m "Initial commit: CareerPilot AI Multi-Agent suite"
```

### Step 3: Link and Push to your GitHub
Copy the remote URL from the GitHub repository you just created (under your account `MVM1011`) and run:

```bash
# 4. Link your local project to your new GitHub repository
git remote add origin https://github.com/MVM1011/CareerPilot-AI.git

# 5. Push the whole codebase safely to your main branch
git push -u origin main
```

*(Note: If you have SSH configured, you can use `git remote add origin git@github.com:MVM1011/CareerPilot-AI.git` instead).*

Once complete, refresh your GitHub page at `https://github.com/MVM1011/CareerPilot-AI` to see your beautiful, complete full-stack workspace!

---

*Generated by CareerPilot AI — Crafted with precision and visual balance for your professional career journey.*
#   C a r e e r P i l o t - A I  
 