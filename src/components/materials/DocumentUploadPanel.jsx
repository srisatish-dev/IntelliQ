import { useRef, useState } from 'react';
import { Upload, FileText, Loader2, AlertCircle } from 'lucide-react';
import { Button, Card } from '../ui';

/**
 * PDF upload area supporting drag-and-drop, file browsing, and sample document loading.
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
    if (file) {
      onUploadFile(file);
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    if (!isProcessing) {
      handleFileSelection(event.dataTransfer.files);
    }
  };

  return (
    <Card className="p-6 sm:p-8 flex flex-col items-center justify-center">
      <div
        onDragOver={(event) => {
          event.preventDefault();
          if (!isProcessing) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`w-full max-w-xl rounded-[10px] border border-dashed p-8 text-center transition-colors duration-150 flex flex-col items-center gap-4 ${
          isDragging
            ? 'border-accent-primary bg-accent-tint/50'
            : 'border-border-strong bg-surface-subtle'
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

        <div className="w-12 h-12 rounded-lg bg-accent-tint border border-accent-primary/30 text-accent-tint-text flex items-center justify-center">
          {isProcessing ? (
            <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
          ) : (
            <Upload className="w-5 h-5" aria-hidden="true" />
          )}
        </div>

        <div className="flex flex-col gap-1.5 max-w-md">
          <h2 className="font-display text-lg font-semibold text-text-primary">
            {isProcessing
              ? 'Processing your PDF document...'
              : 'Upload PDF Study Material'}
          </h2>
          <p className="text-sm text-text-secondary leading-relaxed">
            {isProcessing
              ? 'Extracting page text and detecting topics locally in your browser.'
              : 'Drag and drop lecture notes, textbook chapters, or slides (.pdf) here to ask questions, summarize, and explore topics.'}
          </p>
        </div>

        {errorMessage ? (
          <div
            role="alert"
            className="w-full rounded-lg bg-status-danger-bg border border-status-danger/30 px-3.5 py-2.5 flex items-center gap-2 text-xs text-status-danger-text text-left"
          >
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{errorMessage}</span>
          </div>
        ) : null}

        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
          <Button
            variant="primary"
            disabled={isProcessing}
            onClick={() => inputRef.current?.click()}
          >
            <Upload className="w-4 h-4" aria-hidden="true" />
            <span>Choose PDF File</span>
          </Button>
          <Button
            variant="secondary"
            disabled={isProcessing}
            onClick={onLoadSample}
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>Load Sample Lecture PDF</span>
          </Button>
        </div>
      </div>
    </Card>
  );
}
