import { useRef, useState } from 'react';
import { Upload, FileText, Loader2, AlertCircle } from 'lucide-react';
import { Button, Card } from '../ui';

const STEPS = [
  { num: '01', title: 'Upload PDF', desc: 'Lecture slides, notes, or chapters' },
  { num: '02', title: 'Extract Text', desc: 'Instant page-by-page parsing & topics' },
  { num: '03', title: 'Ask & Cite', desc: 'Summaries & page-linked Q&A' },
];

/**
 * Hero Document Upload Studio with 3-step visual guide (Reference 3 inspired).
 */
export function DocumentUploadPanel({
  onUploadFile,
  onLoadSample,
  isProcessing = false,
  errorMessage = '',
}) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileSelection = (fileList) => {
    const file = fileList?.[0];
    if (file) onUploadFile(file);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    if (!isProcessing) handleFileSelection(event.dataTransfer.files);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <Card
        variant="tint"
        padding="p-6 sm:p-8"
        className="lg:col-span-8 flex flex-col items-center justify-center"
      >
        <div
          onDragOver={(event) => {
            event.preventDefault();
            if (!isProcessing) setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`w-full rounded-2xl border-2 border-dashed p-8 sm:p-10 text-center transition-all duration-150 flex flex-col items-center gap-4 ${
            isDragging
              ? 'border-accent-primary bg-accent-tint'
              : 'border-border-strong bg-surface/80'
          }`}
        >
          <input
            ref={inputRef}
            id="pdf-upload-input"
            type="file"
            accept=".pdf,application/pdf"
            className="sr-only"
            disabled={isProcessing}
            onChange={(event) => {
              handleFileSelection(event.target.files);
              event.target.value = '';
            }}
          />

          <div className="w-14 h-14 rounded-2xl bg-accent-primary text-white flex items-center justify-center shadow-card">
            {isProcessing ? (
              <Loader2 className="w-6 h-6 animate-spin" aria-hidden="true" />
            ) : (
              <Upload className="w-6 h-6" aria-hidden="true" />
            )}
          </div>

          <div className="flex flex-col gap-1.5 max-w-md">
            <h2 className="font-display text-xl font-extrabold text-text-primary">
              {isProcessing
                ? 'Processing your PDF document...'
                : 'Upload PDF Study Material'}
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              {isProcessing
                ? 'Extracting page text and detecting section topics locally in your browser.'
                : 'Drag and drop lecture notes, textbook chapters, or slides (.pdf) to summarize and ask page-cited questions.'}
            </p>
          </div>

          {errorMessage ? (
            <div
              role="alert"
              className="w-full rounded-xl bg-status-danger-bg border border-status-danger/30 px-3.5 py-2.5 flex items-center gap-2 text-xs text-status-danger-text text-left"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          ) : null}

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Button
              variant="primary"
              size="lg"
              disabled={isProcessing}
              onClick={() => inputRef.current?.click()}
            >
              <Upload className="w-4 h-4" aria-hidden="true" />
              <span>Choose PDF File</span>
            </Button>
            <Button
              variant="outline"
              size="lg"
              disabled={isProcessing}
              onClick={onLoadSample}
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Load Sample Lecture PDF</span>
            </Button>
          </div>
        </div>
      </Card>

      {/* Right: 3-Step Visual Workflow Guide (Reference 3) */}
      <div className="lg:col-span-4 flex flex-col gap-3 justify-center">
        {STEPS.map((step) => (
          <Card key={step.num} padding="p-4" className="flex items-center gap-3.5">
            <span className="w-9 h-9 rounded-full bg-accent-primary text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
              {step.num}
            </span>
            <div>
              <h3 className="font-display text-sm font-bold text-text-primary">
                {step.title}
              </h3>
              <p className="text-xs text-text-secondary mt-0.5">{step.desc}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
