import { FeatureScaffold } from '../../components/layout/FeatureScaffold';
import { findRouteMeta } from '../../data/navigation';

export function StudyMaterialPage() {
  const meta = findRouteMeta('/materials');
  return (
    <FeatureScaffold
      routeMeta={meta}
      plannedScope="Will provide a split-screen document reader alongside page-cited Q&A, passage highlighting, and quick section summaries."
      layoutSections={[
        {
          title: 'Study Document Viewer',
          subtitle: 'Uploaded lecture PDFs, page controls & highlighted excerpts',
          colSpan: 'lg:col-span-6',
          badge: 'Left Split',
          placeholderTitle: 'Document preview pane',
          placeholderDescription:
            'PDF selection strip, simulated/parsed document pages, and citation jump targets will be built here later.',
        },
        {
          title: 'Document Q&A Assistant',
          subtitle: 'Grounded questions, page references & flashcard prompts',
          colSpan: 'lg:col-span-6',
          badge: 'Right Split',
          placeholderTitle: 'Grounded Q&A panel',
          placeholderDescription:
            'Citation-linked study answers and suggested document prompts are deferred until feature implementation.',
        },
      ]}
    />
  );
}
