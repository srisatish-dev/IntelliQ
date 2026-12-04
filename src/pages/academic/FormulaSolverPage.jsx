import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageHeader } from '../../components/ui';
import { FormulaInputPanel } from '../../components/formula/FormulaInputPanel';
import { FormulaSolutionPanel } from '../../components/formula/FormulaSolutionPanel';
import { useLearning } from '../../context/LearningContext';
import { FORMULA_DOMAINS, FORMULA_PRESETS } from '../../data/formulaData';
import { findRouteMeta } from '../../data/navigation';
import {
  answerStepFollowUp,
  solveFormulaProblem,
} from '../../services/formulaService';

export function FormulaSolverPage() {
  const routeMeta = findRouteMeta('/formula-solver');
  const [searchParams] = useSearchParams();
  const { recordFormulaPractice } = useLearning();

  const [domain, setDomain] = useState(FORMULA_DOMAINS[0]);
  const [problemText, setProblemText] = useState(FORMULA_PRESETS[0].problem);
  const [solution, setSolution] = useState(null);
  const [followUps, setFollowUps] = useState([]);
  const [isSolving, setIsSolving] = useState(false);
  const [isAnsweringFollowUp, setIsAnsweringFollowUp] = useState(false);

  // Pre-select a matching domain/preset when navigated from Adaptive Learning or Quiz Results
  useEffect(() => {
    const paramTopic = (searchParams.get('topic') || '').toLowerCase();
    if (!paramTopic) return;

    const matchedPreset = FORMULA_PRESETS.find(
      (p) =>
        p.linkedTopic.toLowerCase().includes(paramTopic) ||
        paramTopic.includes(p.linkedTopic.toLowerCase()) ||
        p.domain.toLowerCase().includes(paramTopic)
    );

    if (matchedPreset) {
      setDomain(matchedPreset.domain);
      setProblemText(matchedPreset.problem);
    } else if (paramTopic.includes('eigen') || paramTopic.includes('linear')) {
      setDomain('Linear Algebra');
      setProblemText(FORMULA_PRESETS[1].problem);
    }
  }, [searchParams]);

  const handleSolve = async (overrideDomain, overrideProblem) => {
    const targetDomain = overrideDomain ?? domain;
    const targetProblem = (overrideProblem ?? problemText).trim();
    if (!targetProblem || isSolving) return;

    setIsSolving(true);
    setFollowUps([]);

    try {
      const solved = await solveFormulaProblem({
        domain: targetDomain,
        problemText: targetProblem,
      });
      setSolution(solved);
      recordFormulaPractice({
        domain: solved.domain,
        topic: solved.linkedTopic,
        problemSummary: solved.problemText.slice(0, 72),
        finalAnswer: solved.finalAnswer,
      });
    } finally {
      setIsSolving(false);
    }
  };

  const handleSelectPreset = (preset) => {
    setDomain(preset.domain);
    setProblemText(preset.problem);
    handleSolve(preset.domain, preset.problem);
  };

  const handleAskFollowUp = async ({ question, stepNumber }) => {
    if (!solution || isAnsweringFollowUp) return;
    setIsAnsweringFollowUp(true);
    try {
      const reply = await answerStepFollowUp({
        solution,
        question,
        stepNumber,
      });
      setFollowUps((prev) => [...prev, reply]);
    } finally {
      setIsAnsweringFollowUp(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        section={`${routeMeta.section} • ${routeMeta.groupLabel}`}
        title={routeMeta.label}
        description={routeMeta.description}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <FormulaInputPanel
          domain={domain}
          problemText={problemText}
          onChangeDomain={setDomain}
          onChangeProblem={setProblemText}
          onSelectPreset={handleSelectPreset}
          onSolve={() => handleSolve()}
          isSolving={isSolving}
        />

        <FormulaSolutionPanel
          solution={solution}
          isSolving={isSolving}
          followUps={followUps}
          isAnsweringFollowUp={isAnsweringFollowUp}
          onAskFollowUp={handleAskFollowUp}
        />
      </div>
    </div>
  );
}
