import { FeatureScaffold } from '../../components/layout/FeatureScaffold';
import { findRouteMeta } from '../../data/navigation';

export function LearningAnalyticsPage() {
  const meta = findRouteMeta('/analytics');
  return (
    <FeatureScaffold
      routeMeta={meta}
      plannedScope="Will display quiz score trends, subject-level mastery bars, recurring mistake patterns, and a synthesized weekly improvement plan."
      layoutSections={[
        {
          title: 'Quiz Performance & Subject Trends',
          subtitle: 'Score trajectory over time and subject comparison',
          colSpan: 'lg:col-span-7',
          badge: 'Analytics',
          placeholderTitle: 'Performance trend visualization',
          placeholderDescription:
            'Interactive score trend chart and subject mastery breakdown will be implemented here.',
        },
        {
          title: 'Detected Weaknesses & Study Report',
          subtitle: 'Recurring error patterns and recommended 3-day focus',
          colSpan: 'lg:col-span-5',
          badge: 'Diagnostics',
          placeholderTitle: 'Weakness analyzer report',
          placeholderDescription:
            'Mistake frequency analysis and adaptive plan handoff controls will be added in the feature phase.',
        },
      ]}
    />
  );
}
