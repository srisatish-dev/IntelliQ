import { FeatureScaffold } from '../../components/layout/FeatureScaffold';
import { findRouteMeta } from '../../data/navigation';

export function SkillGapAnalysisPage() {
  const meta = findRouteMeta('/skill-gaps');
  return (
    <FeatureScaffold
      routeMeta={meta}
      plannedScope="Will benchmark verified skills against the selected target career's requirements, highlight missing/weak competencies, and feed Personalized Roadmap."
      layoutSections={[
        {
          title: 'Proficiency vs. Role Benchmark',
          subtitle: 'Current capability bars with target role threshold markers',
          colSpan: 'lg:col-span-7',
          badge: 'Benchmark',
          placeholderTitle: 'Skill comparison bars',
          placeholderDescription:
            'Target-marked skill benchmark bars will be implemented in the Skill Gap Analysis module.',
        },
        {
          title: 'Missing & Priority Skills',
          subtitle: 'Categorized gaps and overall readiness summary',
          colSpan: 'lg:col-span-5',
          badge: 'Gap Summary',
          placeholderTitle: 'Priority gap breakdown',
          placeholderDescription:
            'Missing skill tags and roadmap generation handoff will appear here.',
        },
      ]}
    />
  );
}
