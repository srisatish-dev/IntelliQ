import { FeatureScaffold } from '../../components/layout/FeatureScaffold';
import { findRouteMeta } from '../../data/navigation';

export function PersonalizedRoadmapPage() {
  const meta = findRouteMeta('/roadmap');
  return (
    <FeatureScaffold
      routeMeta={meta}
      plannedScope="Will render a multi-stage learning timeline with interactive milestone checkboxes, capstone projects, and links back to Academic study tools."
      layoutSections={[
        {
          title: 'Staged Learning Path Timeline',
          subtitle: 'Sequential stages, weekly milestones & suggested study activities',
          colSpan: 'lg:col-span-12',
          badge: '4-Stage Path',
          placeholderTitle: 'Milestone roadmap timeline',
          placeholderDescription:
            'Interactive stage progression, completion tracking, and study-tool links will be implemented here.',
        },
      ]}
    />
  );
}
