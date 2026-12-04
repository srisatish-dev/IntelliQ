import { FeatureScaffold } from '../../components/layout/FeatureScaffold';
import { findRouteMeta } from '../../data/navigation';

export function ConceptSimplificationPage() {
  const meta = findRouteMeta('/concepts');
  return (
    <FeatureScaffold
      routeMeta={meta}
      plannedScope="Will include topic/difficulty controls, an interactive prerequisite-to-application concept graph, and plain-language explanations."
      layoutSections={[
        {
          title: 'Interactive Concept Graph',
          subtitle: 'Visual node map linking prerequisites, core ideas, and applications',
          colSpan: 'lg:col-span-12',
          badge: 'Canvas',
          placeholderTitle: 'Concept connection map',
          placeholderDescription:
            'Interactive SVG node graph and node-detail inspector will be implemented in the Concept Simplification module.',
        },
        {
          title: 'Simplified Mental Model',
          subtitle: 'Intuitive breakdown scaled to selected difficulty',
          colSpan: 'lg:col-span-7',
          placeholderTitle: 'Plain-language explanation',
          placeholderDescription:
            'Analogy-driven conceptual explanations will populate this panel.',
        },
        {
          title: 'Prerequisites & Key Terms',
          subtitle: 'Foundational concepts and mastery readiness tags',
          colSpan: 'lg:col-span-5',
          placeholderTitle: 'Prerequisite checklist',
          placeholderDescription:
            'Linked prerequisite mastery tags will appear here.',
        },
      ]}
    />
  );
}
