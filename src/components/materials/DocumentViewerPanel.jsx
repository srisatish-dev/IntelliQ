import { useRef } from 'react';
import {
  FileText,
  Upload,
  ChevronLeft,
  ChevronRight,
  Loader2,
  BookOpen,
} from 'lucide-react';
import { Badge, Button, Card } from '../ui';

/**
 * Left split panel showing uploaded document metadata, switcher, topics, and extracted page content.
 */
export function DocumentViewerPanel({
  documents,
  activeDocument,
  currentPage,
  highlightExcerpt,
  isProcessingUpload,
  onSelectDocument,
  onChangePage,
  onUploadAnother,
  onAskAboutTopic,
}) {
  const fileInputRef = useRef(null);

  const activePageObj =
    activeDocument.pages.find((p) => p.pageNumber === currentPage) ||
    activeDocument.pages[0];

  const statusTone = activeDocument.status === 'ready' ? 'success' : 'warning';
  const statusLabel =
    activeDocument.status === 'ready' ? 'Extracted' : 'No Text Layer';

  return (
    <Card
      padding="p-0"
      className="lg:col-span-7 flex flex-col overflow-hidden min-h-[540px] lg:h-[calc(100vh-13.5rem)]"
    >
      {/* Hidden input for uploading another PDF */}
      <input
        ref={fileInputRef}
        id="pdf-upload-another-input"
        type="file"
        accept=".pdf,application/pdf"
        className="sr-only"
        disabled={isProcessingUpload}
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) onUploadAnother(file);
          event.target.value = '';
        }}
      />

      {/* Document Info Header */}
      <div className="p-4 border-b border-border-subtle flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-accent-tint border border-accent-primary/30 text-accent-tint-text flex items-center justify-center shrink-0">
            <FileText className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="font-display text-sm font-semibold text-text-primary truncate max-w-[230px] sm:max-w-[280px]">
                {activeDocument.name}
              </h2>
              <Badge tone={statusTone}>{statusLabel}</Badge>
            </div>
            <p className="text-xs text-text-secondary tabular-nums mt-0.5">
              {activeDocument.pageCount} page
              {activeDocument.pageCount === 1 ? '' : 's'} •{' '}
              {activeDocument.sizeLabel} • {activeDocument.totalWords} words
            </p>
          </div>
        </div>

        <Button
          variant="secondary"
          size="sm"
          disabled={isProcessingUpload}
          onClick={() => fileInputRef.current?.click()}
        >
          {isProcessingUpload ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <Upload className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          <span>{isProcessingUpload ? 'Extracting...' : 'Upload Another'}</span>
        </Button>
      </div>

      {/* Document Switcher (when 2+ documents exist in session) */}
      {documents.length > 1 ? (
        <div className="px-4 py-2 bg-surface-subtle border-b border-border-subtle flex items-center gap-2 overflow-x-auto">
          {documents.map((doc) => {
            const isActive = doc.id === activeDocument.id;
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => onSelectDocument(doc.id)}
                className={`px-3 py-1 rounded-md text-xs font-medium shrink-0 border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-accent-tint border-accent-primary/35 text-accent-tint-text'
                    : 'bg-surface border-border-subtle text-text-secondary hover:text-text-primary'
                }`}
              >
                {doc.name}
              </button>
            );
          })}
        </div>
      ) : null}

      {/* Detected Topics Strip */}
      {activeDocument.detectedTopics?.length > 0 ? (
        <div className="px-4 py-2.5 bg-surface-subtle/60 border-b border-border-subtle flex flex-col gap-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            Topics Detected in Document (Click to Explain)
          </span>
          <div className="flex flex-wrap gap-1.5">
            {activeDocument.detectedTopics.slice(0, 5).map((topic) => (
              <button
                key={`${topic.pageNumber}-${topic.title}`}
                type="button"
                onClick={() => onAskAboutTopic(topic)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface border border-border-subtle hover:border-accent-primary/60 text-xs text-text-primary transition-colors cursor-pointer"
              >
                <BookOpen className="w-3 h-3 text-accent-text shrink-0" aria-hidden="true" />
                <span className="truncate max-w-[180px]">{topic.title}</span>
                <span className="font-mono text-[10px] text-text-muted tabular-nums">
                  p.{topic.pageNumber}
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {/* Extracted Page Content */}
      <div className="flex-1 p-4 sm:p-5 bg-surface-subtle/40 overflow-y-auto flex flex-col gap-3">
        <div className="rounded-2xl bg-surface border border-border-subtle p-4 sm:p-5 flex flex-col gap-3 shadow-xs">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-border-subtle/80">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
              Extracted Document Text
            </span>
            <span className="font-mono text-xs text-text-secondary tabular-nums">
              Page {activePageObj?.pageNumber || 1} / {activeDocument.pageCount}
            </span>
          </div>

          {highlightExcerpt &&
          activePageObj?.text
            ?.toLowerCase()
            .includes(highlightExcerpt.slice(0, 40).toLowerCase()) ? (
            <div className="rounded-lg bg-accent-tint/60 border border-accent-primary/35 px-3.5 py-2.5 flex flex-col gap-1">
              <span className="text-[11px] font-semibold text-accent-tint-text">
                Referenced Passage (Page {activePageObj.pageNumber})
              </span>
              <p className="text-xs text-text-primary leading-relaxed">
                {highlightExcerpt}
              </p>
            </div>
          ) : null}

          {activePageObj?.text ? (
            <div className="text-sm text-text-secondary leading-relaxed whitespace-pre-wrap">
              {activePageObj.text}
            </div>
          ) : (
            <p className="text-sm text-text-muted italic">
              No selectable text was found on this page.
            </p>
          )}
        </div>
      </div>

      {/* Page Pagination Footer */}
      <div className="px-4 py-3 bg-surface border-t border-border-subtle flex items-center justify-between gap-3">
        <Button
          variant="outline"
          size="sm"
          disabled={currentPage <= 1}
          onClick={() => onChangePage(currentPage - 1)}
        >
          <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Previous</span>
        </Button>

        <span className="text-xs font-medium text-text-secondary tabular-nums">
          Page {currentPage} of {activeDocument.pageCount}
        </span>

        <Button
          variant="outline"
          size="sm"
          disabled={currentPage >= activeDocument.pageCount}
          onClick={() => onChangePage(currentPage + 1)}
        >
          <span>Next</span>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Button>
      </div>
    </Card>
  );
}
