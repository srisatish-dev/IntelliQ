import { useState } from 'react';
import { ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { Button, Card, FieldLabel, SelectField } from '../ui';
import {
  DOMAIN_OPTIONS,
  EDUCATION_OPTIONS,
  INTEREST_OPTIONS,
  PREFERENCE_OPTIONS,
  SKILL_CATALOG,
} from '../../data/careerData';

/**
 * Editable student profile form for Career Recommendation compatibility scoring.
 */
export function CareerProfileForm({
  profile,
  onAnalyze,
  isAnalyzing,
}) {
  const [draft, setDraft] = useState(profile);
  const [showSkillEditor, setShowSkillEditor] = useState(false);

  const toggleInterest = (interest) => {
    setDraft((prev) => {
      const exists = prev.interests.includes(interest);
      if (exists && prev.interests.length === 1) return prev; // Keep at least 1 interest
      return {
        ...prev,
        interests: exists
          ? prev.interests.filter((i) => i !== interest)
          : [...prev.interests, interest],
      };
    });
  };

  const handleSkillChange = (skillName, value) => {
    setDraft((prev) => ({
      ...prev,
      skills: {
        ...prev.skills,
        [skillName]: Number(value),
      },
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onAnalyze(draft);
  };

  const strongSkillNames = Object.entries(draft.skills)
    .filter(([, level]) => level >= 65)
    .map(([name]) => name);

  return (
    <Card className="flex flex-col gap-5">
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-semibold text-text-primary">
              Student Career Profile
            </h2>
            <p className="text-xs text-text-secondary mt-0.5">
              Customize your education, interests, domain preferences, and skills to re-rank matching careers.
            </p>
          </div>
          <Button
            id="analyze-careers-btn"
            type="submit"
            variant="primary"
            disabled={isAnalyzing}
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>
              {isAnalyzing ? 'Analyzing Profile...' : 'Analyze Career Matches'}
            </span>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FieldLabel label="Education & Field of Study">
            <SelectField
              id="career-education"
              value={draft.education}
              disabled={isAnalyzing}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, education: e.target.value }))
              }
            >
              {EDUCATION_OPTIONS.map((edu) => (
                <option key={edu} value={edu}>
                  {edu}
                </option>
              ))}
            </SelectField>
          </FieldLabel>

          <FieldLabel label="Preferred Work Domain">
            <SelectField
              id="career-domain"
              value={draft.preferredDomain}
              disabled={isAnalyzing}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, preferredDomain: e.target.value }))
              }
            >
              {DOMAIN_OPTIONS.map((dom) => (
                <option key={dom} value={dom}>
                  {dom}
                </option>
              ))}
            </SelectField>
          </FieldLabel>

          <FieldLabel label="Career Preference">
            <SelectField
              id="career-preference"
              value={draft.careerPreference}
              disabled={isAnalyzing}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, careerPreference: e.target.value }))
              }
            >
              {PREFERENCE_OPTIONS.map((pref) => (
                <option key={pref} value={pref}>
                  {pref}
                </option>
              ))}
            </SelectField>
          </FieldLabel>
        </div>

        {/* Areas of Interest */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-text-secondary tracking-wide">
            Areas of Interest
          </span>
          <div className="flex flex-wrap gap-2">
            {INTEREST_OPTIONS.map((interest) => {
              const selected = draft.interests.includes(interest);
              return (
                <button
                  key={interest}
                  type="button"
                  disabled={isAnalyzing}
                  aria-pressed={selected}
                  onClick={() => toggleInterest(interest)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-accent-tint border-accent-primary/50 text-accent-tint-text'
                      : 'bg-surface-subtle border-border-subtle text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {interest}
                </button>
              );
            })}
          </div>
        </div>

        {/* Collapsible Skill Proficiency Editor */}
        <div className="pt-3 border-t border-border-subtle flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-text-secondary">
              <strong className="text-text-primary">Strongest Skills: </strong>
              {strongSkillNames.length > 0
                ? strongSkillNames.join(', ')
                : 'Adjust skill proficiencies below'}
            </span>
            <button
              type="button"
              onClick={() => setShowSkillEditor((prev) => !prev)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-accent-text hover:underline cursor-pointer"
            >
              <span>
                {showSkillEditor ? 'Hide Skill Levels' : 'Adjust Skill Levels'}
              </span>
              {showSkillEditor ? (
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>

          {showSkillEditor ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
              {SKILL_CATALOG.map((skillName) => {
                const val = draft.skills[skillName] ?? 0;
                return (
                  <label
                    key={skillName}
                    className="p-3 rounded-lg bg-surface-subtle border border-border-subtle flex flex-col gap-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-text-primary truncate">
                        {skillName}
                      </span>
                      <span className="font-mono text-accent-text tabular-nums">
                        {val}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="5"
                      value={val}
                      onChange={(e) =>
                        handleSkillChange(skillName, e.target.value)
                      }
                      className="w-full accent-accent-primary cursor-pointer"
                    />
                  </label>
                );
              })}
            </div>
          ) : null}
        </div>
      </form>
    </Card>
  );
}
