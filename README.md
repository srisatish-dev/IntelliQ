# IntelliQ - AI-Based Smart Education Intelligence Platform

## Problem Statement

IntelliQ - AI-Based Smart Education Intelligence Platform

Traditional educational systems often follow standardized teaching and learning approaches that do not adequately address the individual learning requirements, career skill development needs, and overall well-being of students. Many learners struggle to grasp complex academic concepts, locate and digest suitable study materials, evaluate their learning progress accurately, and pinpoint specific subject strengths and weaknesses.

Beyond coursework, students frequently lack structured guidance for exploring suitable career paths, benchmarking required competencies, identifying existing skill gaps, and following an organized learning roadmap. At the same time, academic workload, mental clutter, and studying in isolation can reduce motivation, focus, and productivity. There is a clear need for an integrated educational platform that brings personalized academic learning, career-oriented skill development, and student well-being together in one unified workspace.

## Description

IntelliQ is an AI-based smart education intelligence platform built to elevate the overall student learning experience through three integrated modules: Academic Learning, Skill Development, and Student Well-being & Mental Wellness. The Academic Learning module supports day-to-day coursework with a personal tutor, study material assistant, visual concept simplification, quiz generation and evaluation, step-by-step formula solving, adaptive study recommendations, and performance analytics.

The Skill Development module guides students from exploration to execution by recommending relevant career tracks, analyzing skill gaps against target benchmarks, and generating personalized learning roadmaps. To help learners stay balanced and focused, the Student Well-being & Mental Wellness module provides a Mind Dump Box for organizing thoughts and tasks, a Digital Twin Study Companion for virtual collaborative co-study sessions, and Stress Relief & Relaxation tools featuring guided breathing, mindfulness, and calming breaks. The current repository runs as a demo-first interactive web prototype with client-side service modules and local browser state.

## Key Features

### Module 1 – Academic Learning

1. **AI Personal Tutor** – Provides personalized academic assistance and doubt clarification.
2. **AI Study Material Assistant** – Helps students upload, explore, and summarize study materials.
3. **AI Concept Connection & Simplification** – Simplifies complex concepts and connects related topics.
4. **AI Quiz Generator & Answer Evaluator** – Generates quizzes and evaluates student answers.
5. **AI Formula & Problem-Solving Assistant** – Provides formula explanations and step-by-step solutions.
6. **AI Adaptive Learning** – Adjusts learning recommendations based on student performance.
7. **AI Learning Progress & Weakness Analyzer** – Tracks progress and identifies strengths and weaknesses.

### Module 2 – Skill Development

8. **AI Career Recommendation** – Suggests suitable career paths based on student interests.
9. **Skill Gap Analysis** – Identifies the skills required for a selected career and existing skill gaps.
10. **Personalized Learning Roadmap** – Provides a structured learning path for career development.

### Module 3 – Student Well-being & Mental Wellness

11. **Mind Dump Box** – Helps students capture, organize, and prioritize their thoughts and tasks.
12. **Digital Twin – Study Companion** – Connects students through virtual collaborative study sessions.
13. **Stress Relief & Relaxation** – Offers guided breathing, mindfulness, meditation, and relaxation activities.

## Technologies Used

### Implemented (Current Prototype)

- **Frontend:** React, Vite, React Router DOM
- **Styling & Icons:** Tailwind CSS, Lucide React
- **PDF Processing:** `pdfjs-dist` (client-side PDF text extraction)
- **Data Visualization:** Custom interactive SVG charts, progress rings, and concept graphs
- **Application Logic & Storage:** Modular JavaScript services with local JSON/seed data and browser `localStorage` persistence

### Planned / Future Extensions

- **Backend:** Python, FastAPI
- **AI Integration:** Google Gemini API
- **Server-Side PDF & Math Processing:** PyMuPDF, SymPy
- **Extended Charting:** Recharts

## Tools Used

- Visual Studio Code
- Git and GitHub
- Antigravity IDE
- Stitch (UI design)

## Team Members

| Name | Roll Number | Role |
|---|---|---|
| SRI SATISH B | 7376252AD342 | Team Lead & System Integration |
| JEEVENTIKA R | 7376252AD198 | Academic Learning Module |
| HEMAVATHI B | 7376252AD184 | Skill Development Module |
| PREETHIKA K | 7376252AD283 | Student Well-being Module |
| KAMALESH P | 7376252AD203 | AI Integration & Backend |
| VARSHINI M | 7376251CS459 | Frontend Development & UI/UX |

## How to Run

1. Clone the repository:

   ```bash
   git clone https://github.com/srisatish-dev/IntelliQ.git
   ```

2. Navigate to the project directory:

   ```bash
   cd IntelliQ
   ```

3. Install the frontend dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the application in your browser using the local URL displayed by Vite (typically `http://localhost:5173`).
