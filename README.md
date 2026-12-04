# IntelliQ — AI Learning & Skill Development Workspace

IntelliQ is an academic learning and career skill-development web application built with React, Vite, and Tailwind CSS. It brings together 10 connected student workflows spanning guided tutoring, PDF study assistance, visual concept mapping, quiz evaluation, step-by-step formula solving, adaptive planning, progress analytics, career matching, skill gap benchmarking, and milestone-driven roadmaps.

---

## Core Modules

### Workspace Overview (`/`)
- Live summary dashboard displaying overall mastery gauges, quiz average trend, subject readiness bars, recent assessments, next adaptive recommendation, quick-launch feature tiles, and dual **Light / Dark** theme switching.

### Academic Learning Suite
1. **AI Personal Tutor (`/tutor`)** — Interactive, subject-aware studio with conversation history, Socratic guidance, follow-up prompts, and "Explain Simpler" depth adjustment.
2. **AI Study Material Assistant (`/materials`)** — Client-side PDF upload and text extraction (`pdfjs-dist`) paired with a split-pane document reader, suggested actions (`Summarize Document`, `Explain a Topic`), and page-cited Q&A.
3. **AI Concept Connection & Simplification (`/concepts`)** — Simplifies difficult topics into structured explanations, analogies, prerequisites, subtopics, and an interactive SVG concept map with a docked node inspector.
4. **AI Quiz Generator & Answer Evaluator (`/quiz`)** — Custom quiz setup (subject, topic, difficulty, question count), focused quiz runner, answer evaluation with explanations, topic breakdown, and automatic sync to learning analytics.
5. **AI Formula & Problem-Solving Assistant (`/formula-solver`)** — Identifies governing formulas, explains applicability, extracts knowns/unknowns, and renders numbered step-by-step derivations with follow-up Q&A.
6. **AI Adaptive Learning (`/adaptive`)** — Calibrates difficulty (`Easy`, `Medium`, `Hard`) and prioritizes what to revise next based on quiz performance and topic mastery.
7. **AI Learning Progress & Weakness Analyzer (`/analytics`)** — Tracks learning progress KPIs, SVG score trend charts, subject-wise performance, strengths/weaknesses, and recent assessment history.

### Skill Development Pathway
8. **AI Career Recommendation (`/careers`)** — Matches student interests, coursework, and proficiency levels to ranked career roles with compatibility scoring.
9. **Skill Gap Analysis (`/skill-gaps`)** — Benchmarks current proficiency sliders against selected role requirements, categorizing skills into **Matching**, **Partially Developed**, and **Missing**, ordered by priority.
10. **Personalized Roadmap (`/roadmap`)** — Generates prerequisite-ordered learning phases from identified skill gaps (skipping already-mastered skills), with estimated durations, interactive milestone checklists, phase filters, and live completion tracking.

---

## Tech Stack

- **Frontend:** React 19, React Router DOM 7
- **Build Tooling:** Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with custom Light & Dark CSS design tokens
- **PDF Processing:** `pdfjs-dist` (client-side text extraction)
- **Icons:** `lucide-react`

---

## Project Structure

```text
src/
├── components/
│   ├── analytics/    # Score trend SVG chart
│   ├── concepts/     # Interactive SVG concept map & breakdown panels
│   ├── formula/      # Problem input & step-by-step derivation panels
│   ├── layout/       # Floating dock, collapsible sidebar, top bar, mobile drawer
│   ├── materials/    # PDF upload dropzone, extracted reader, & Q&A panel
│   ├── quiz/         # Quiz setup, runner, & evaluation panels
│   ├── skills/       # Career profile form
│   ├── tutor/        # Session sidebar & message list
│   └── ui/           # Shared primitives (Card, Button, Badge, ProgressRing, Tabs, etc.)
├── context/          # LearningContext (shared progress/roadmap state) & ThemeContext
├── data/             # Navigation metadata, seed analytics, & career presets
├── pages/
│   ├── OverviewPage.jsx
│   ├── academic/     # Tutor, Materials, Concepts, Quiz, Formula Solver, Adaptive, Analytics
│   └── skills/       # Careers, Skill Gap Analysis, Personalized Roadmap
└── services/         # Modular service layer (PDF, Tutor, Quiz, Formula, Analytics, Career, Roadmap)
```

> **Note:** AI responses, concept breakdowns, quiz generation, and calculations currently use local service modules separated from UI components so external AI APIs (such as Gemini) or a backend can be integrated cleanly later.

---

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation & Development
```bash
npm install
npm run dev
```

### Production Build & Preview
```bash
npm run build
npm run preview
```
