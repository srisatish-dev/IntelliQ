import { FeatureScaffold } from '../../components/layout/FeatureScaffold';
import { findRouteMeta } from '../../data/navigation';

export function CareerRecommendationPage() {
  const meta = findRouteMeta('/careers');
  return (
    <FeatureScaffold
      routeMeta={meta}
      plannedScope="Will allow students to adjust interests and coursework signals, compare matched career roles, and select an active target role for Skill Gap Analysis."
      layoutSections={[
        {
          title: 'Recommended Career Matches',
          subtitle: 'Ranked role fits with alignment percentages & core skill tags',
          colSpan: 'lg:col-span-5',
          badge: 'Role List',
          placeholderTitle: 'Career match selector',
          placeholderDescription:
            'Selectable role cards with alignment scores will be implemented in the Skill Development phase.',
        },
        {
          title: 'Selected Role Fit Breakdown',
          subtitle: 'Why this role aligns with your academic profile & next-step CTA',
          colSpan: 'lg:col-span-7',
          badge: 'Detail View',
          placeholderTitle: 'Career rationale & pathway handoff',
          placeholderDescription:
            'Role justification and direct transition to Skill Gap Analysis will populate this view.',
        },
      ]}
    />
  );
}
