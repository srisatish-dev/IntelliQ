import { Sparkles } from 'lucide-react';
import { Button, Card, FieldLabel, SelectField, TextArea } from '../ui';
import { FORMULA_DOMAINS, FORMULA_PRESETS } from '../../data/formulaData';

/**
 * Left input panel for entering or choosing mathematical/numerical problems.
 */
export function FormulaInputPanel({
  domain,
  problemText,
  onChangeDomain,
  onChangeProblem,
  onSelectPreset,
  onSolve,
  isSolving,
}) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSolve();
  };

  return (
    <Card className="lg:col-span-5 flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h2 className="font-display text-base font-semibold text-text-primary">
          Problem Input
        </h2>
        <p className="text-xs text-text-secondary leading-relaxed">
          Enter any formula-based or numerical problem, or try a preset below.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <FieldLabel label="Subject Domain">
          <SelectField
            id="formula-domain"
            value={domain}
            disabled={isSolving}
            onChange={(e) => onChangeDomain(e.target.value)}
          >
            {FORMULA_DOMAINS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </SelectField>
        </FieldLabel>

        <FieldLabel label="Problem Statement">
          <TextArea
            id="formula-problem-input"
            rows={5}
            value={problemText}
            disabled={isSolving}
            onChange={(e) => onChangeProblem(e.target.value)}
            placeholder="e.g. A 2.5 kg projectile is launched at 30 m/s at an angle of 37°..."
          />
        </FieldLabel>

        <Button
          id="solve-formula-btn"
          type="submit"
          variant="primary"
          disabled={isSolving || !problemText.trim()}
          className="w-full"
        >
          <Sparkles className="w-4 h-4" aria-hidden="true" />
          <span>{isSolving ? 'Solving Step-by-Step...' : 'Solve Step-by-Step'}</span>
        </Button>
      </form>

      <div className="pt-3 border-t border-border-subtle flex flex-col gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
          Example Problems
        </span>
        <div className="flex flex-wrap gap-2">
          {FORMULA_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              disabled={isSolving}
              onClick={() => onSelectPreset(preset)}
              className="px-2.5 py-1 rounded-full bg-surface-subtle border border-border-subtle hover:border-accent-primary/60 text-xs text-text-secondary hover:text-text-primary transition-colors cursor-pointer disabled:opacity-50"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    </Card>
  );
}
