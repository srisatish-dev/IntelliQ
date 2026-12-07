import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LearningProvider } from './context/LearningContext';
import { ThemeProvider } from './context/ThemeContext';
import { WellbeingProvider } from './context/WellbeingContext';
import { AppShell } from './components/layout/AppShell';
import { OverviewPage } from './pages/OverviewPage';
import { PersonalTutorPage } from './pages/academic/PersonalTutorPage';
import { StudyMaterialPage } from './pages/academic/StudyMaterialPage';
import { ConceptSimplificationPage } from './pages/academic/ConceptSimplificationPage';
import { QuizEvaluatorPage } from './pages/academic/QuizEvaluatorPage';
import { FormulaSolverPage } from './pages/academic/FormulaSolverPage';
import { AdaptiveLearningPage } from './pages/academic/AdaptiveLearningPage';
import { LearningAnalyticsPage } from './pages/academic/LearningAnalyticsPage';
import { CareerRecommendationPage } from './pages/skills/CareerRecommendationPage';
import { SkillGapAnalysisPage } from './pages/skills/SkillGapAnalysisPage';
import { PersonalizedRoadmapPage } from './pages/skills/PersonalizedRoadmapPage';
import { MindDumpPage } from './pages/wellbeing/MindDumpPage';
import { StudyCompanionPage } from './pages/wellbeing/StudyCompanionPage';
import { StressReliefPage } from './pages/wellbeing/StressReliefPage';

export function App() {
  return (
    <ThemeProvider>
      <LearningProvider>
        <WellbeingProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<AppShell />}>
                <Route index element={<OverviewPage />} />

                {/* Academic Learning (Features 1-7) */}
                <Route path="/tutor" element={<PersonalTutorPage />} />
                <Route path="/materials" element={<StudyMaterialPage />} />
                <Route path="/concepts" element={<ConceptSimplificationPage />} />
                <Route path="/quiz" element={<QuizEvaluatorPage />} />
                <Route path="/formula-solver" element={<FormulaSolverPage />} />
                <Route path="/adaptive" element={<AdaptiveLearningPage />} />
                <Route path="/analytics" element={<LearningAnalyticsPage />} />

                {/* Skill Development (Features 8-10) */}
                <Route path="/careers" element={<CareerRecommendationPage />} />
                <Route path="/skill-gaps" element={<SkillGapAnalysisPage />} />
                <Route path="/roadmap" element={<PersonalizedRoadmapPage />} />

                {/* Student Well-being & Mental Wellness (Features 11-13) */}
                <Route path="/mind-dump" element={<MindDumpPage />} />
                <Route path="/study-companion" element={<StudyCompanionPage />} />
                <Route path="/stress-relief" element={<StressReliefPage />} />

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </WellbeingProvider>
      </LearningProvider>
    </ThemeProvider>
  );
}

export default App;
