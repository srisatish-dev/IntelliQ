import { useState } from 'react';
import { ArrowRight, Briefcase, CheckCircle2 } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  LoadingState,
  PageHeader,
  ProgressRing,
} from '../../components/ui';
import { CareerProfileForm } from '../../components/skills/CareerProfileForm';
import { useLearning } from '../../context/LearningContext';
import { findRouteMeta } from '../../data/navigation';
import { generateCareerRecommendations } from '../../services/careerService';

export function CareerRecommendationPage() {
  const routeMeta = findRouteMeta('/careers');
  const {
    careerProfile,
    careerRecommendations,
    selectedCareerId,
    selectedCareer,
    setSelectedCareerId,
    updateCareerProfileAndMatches,
  } = useLearning();

  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async (nextProfile) => {
    setIsAnalyzing(true);
    try {
      const ranked = await generateCareerRecommendations(nextProfile);
      updateCareerProfileAndMatches(nextProfile, ranked);
      if (ranked[0]) {
        setSelectedCareerId(ranked[0].id);
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        section={`${routeMeta.section} • ${routeMeta.groupLabel}`}
        title={routeMeta.label}
        description={routeMeta.description}
        actions={
          selectedCareer ? (
            <Button to="/skill-gaps" variant="primary" size="sm">
              <span>Analyze Skill Gaps</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Button>
          ) : null
        }
      />

      <CareerProfileForm
        profile={careerProfile}
        onAnalyze={handleAnalyze}
        isAnalyzing={isAnalyzing}
      />

      {isAnalyzing ? (
        <LoadingState message="Evaluating profile compatibility across career tracks..." />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Ranked Career Cards */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="flex items-center justify-between px-1">
              <h2 className="font-display text-sm font-semibold text-text-primary">
                Recommended Careers (Ranked)
              </h2>
              <span className="text-xs text-text-muted tabular-nums">
                {careerRecommendations.length} roles
              </span>
            </div>

            {careerRecommendations.map((career, idx) => {
              const isSelected = career.id === selectedCareer?.id;
              return (
                <button
                  key={career.id}
                  type="button"
                  onClick={() => setSelectedCareerId(career.id)}
                  aria-pressed={isSelected}
                  className={`w-full text-left p-5 rounded-3xl border transition-all cursor-pointer flex flex-col gap-3.5 ${
                    isSelected
                      ? 'iq-card-gradient text-white border-transparent shadow-elevated'
                      : 'bg-surface border-border-subtle hover:border-border-strong'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        {isSelected ? (
                          <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-semibold text-white">
                            {idx === 0 ? 'Top Match' : `Rank #${idx + 1}`} • Selected
                          </span>
                        ) : idx === 0 ? (
                          <Badge tone="accent">Top Match</Badge>
                        ) : (
                          <Badge tone="neutral">Rank #{idx + 1}</Badge>
                        )}
                      </div>
                      <h3
                        className={`font-display text-base font-bold mt-0.5 ${
                          isSelected ? 'text-white' : 'text-text-primary'
                        }`}
                      >
                        {career.title}
                      </h3>
                    </div>

                    {isSelected ? (
                      <div className="px-3 py-1.5 rounded-2xl bg-white/15 border border-white/20 text-center shrink-0">
                        <span className="font-display text-lg font-bold text-white tabular-nums">
                          {career.compatibilityScore}%
                        </span>
                      </div>
                    ) : (
                      <ProgressRing
                        value={career.compatibilityScore}
                        size={46}
                        strokeWidth={4}
                        tone="accent"
                      />
                    )}
                  </div>

                  <p
                    className={`text-xs leading-relaxed ${
                      isSelected ? 'text-white/85' : 'text-text-secondary'
                    }`}
                  >
                    {career.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {career.requiredSkills.slice(0, 4).map((skill) => (
                      <span
                        key={skill.name}
                        className={`px-2.5 py-0.5 rounded-full border text-[11px] font-medium ${
                          isSelected
                            ? 'bg-white/15 border-white/20 text-white'
                            : 'bg-surface-subtle border-border-subtle text-text-secondary'
                        }`}
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Selected Career Detailed Breakdown */}
          {selectedCareer ? (
            <Card className="lg:col-span-7 flex flex-col gap-5">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-border-subtle">
                <div className="flex flex-col gap-1.5 max-w-xl">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge tone="accent">
                      {selectedCareer.compatibilityScore}% Compatibility
                    </Badge>
                    <Badge tone="neutral">{selectedCareer.domain}</Badge>
                  </div>
                  <h2 className="font-display text-xl font-bold text-text-primary">
                    {selectedCareer.title}
                  </h2>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {selectedCareer.description}
                  </p>
                </div>

                <Button
                  id="proceed-skill-gap-btn"
                  to="/skill-gaps"
                  variant="primary"
                >
                  <span>Proceed to Skill Gap Analysis</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>

              {/* Reasons for Recommendation */}
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center gap-2">
                  <Briefcase
                    className="w-4 h-4 text-accent-text shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-sm font-semibold text-text-primary">
                    Why This Career Fits Your Profile
                  </h3>
                </div>
                <ul className="flex flex-col gap-2">
                  {selectedCareer.reasons.map((reason, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-text-secondary leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-status-success shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Required Skills */}
              <div className="flex flex-col gap-2.5">
                <h3 className="font-display text-sm font-semibold text-text-primary">
                  Required Skills &amp; Target Proficiency
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedCareer.requiredSkills.map((skill) => {
                    const current = careerProfile.skills[skill.name] ?? 0;
                    const meets = current >= skill.requiredLevel;
                    return (
                      <div
                        key={skill.name}
                        className="p-3 rounded-lg bg-surface-subtle border border-border-subtle flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-text-primary truncate">
                            {skill.name}
                          </p>
                          <p className="text-[11px] text-text-muted">
                            {skill.importance} Priority
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="font-mono text-xs text-text-primary tabular-nums block">
                            Target {skill.requiredLevel}%
                          </span>
                          <span
                            className={`font-mono text-[11px] tabular-nums ${
                              meets ? 'text-status-success-text' : 'text-text-muted'
                            }`}
                          >
                            Yours: {current}%
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Relevant Knowledge Areas */}
              <div className="flex flex-col gap-2 pt-2 border-t border-border-subtle">
                <h3 className="font-display text-sm font-semibold text-text-primary">
                  Relevant Knowledge Areas
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedCareer.knowledgeAreas.map((area) => (
                    <Badge key={area} tone="neutral">
                      {area}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          ) : null}
        </div>
      )}
    </div>
  );
}
