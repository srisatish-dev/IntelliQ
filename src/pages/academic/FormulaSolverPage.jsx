import { FeatureScaffold } from '../../components/layout/FeatureScaffold';
import { findRouteMeta } from '../../data/navigation';

export function FormulaSolverPage() {
  const meta = findRouteMeta('/formula-solver');
  return (
    <FeatureScaffold
      routeMeta={meta}
      plannedScope="Will provide problem input (text/image mode), governing formula identification, extracted variable cards, and step-by-step derivations."
      layoutSections={[
        {
          title: 'Problem Input',
          subtitle: 'Subject domain selector & equation/word-problem entry',
          colSpan: 'lg:col-span-5',
          badge: 'Input Panel',
          placeholderTitle: 'Problem statement editor',
          placeholderDescription:
            'Domain selection and structured problem input controls will be wired up in the Formula Solver phase.',
        },
        {
          title: 'Structured Solution & Derivation',
          subtitle: 'Governing formula, variable units & step-by-step math output',
          colSpan: 'lg:col-span-7',
          badge: 'Output Panel',
          placeholderTitle: 'Step-by-step derivation view',
          placeholderDescription:
            'Formula breakdown, variable extraction, and verified final result cards will render here.',
        },
      ]}
    />
  );
}
