import { useMemo, useState } from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';
import { Button, PageHeader } from '../../components/ui';
import { DocumentUploadPanel } from '../../components/materials/DocumentUploadPanel';
import { DocumentViewerPanel } from '../../components/materials/DocumentViewerPanel';
import { MaterialChatPanel } from '../../components/materials/MaterialChatPanel';
import { findRouteMeta } from '../../data/navigation';
import { SAMPLE_STUDY_DOCUMENT } from '../../data/studyMaterialData';
import { extractPdfDocument } from '../../services/pdfProcessor';
import { generateDocumentAnswer } from '../../services/studyAssistantService';

export function StudyMaterialPage() {
  const routeMeta = findRouteMeta('/materials');

  const [documents, setDocuments] = useState([]);
  const [activeDocId, setActiveDocId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [highlightExcerpt, setHighlightExcerpt] = useState('');
  const [conversationsByDoc, setConversationsByDoc] = useState({});
  const [isProcessingUpload, setIsProcessingUpload] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const activeDocument = useMemo(
    () => documents.find((doc) => doc.id === activeDocId) || null,
    [documents, activeDocId]
  );

  const activeMessages = useMemo(
    () => (activeDocument ? conversationsByDoc[activeDocument.id] || [] : []),
    [conversationsByDoc, activeDocument]
  );

  const handleUploadFile = async (file) => {
    setUploadError('');
    setIsProcessingUpload(true);

    try {
      const extractedDoc = await extractPdfDocument(file);
      setDocuments((prev) => [extractedDoc, ...prev]);
      setActiveDocId(extractedDoc.id);
      setCurrentPage(1);
      setHighlightExcerpt('');
    } catch (error) {
      setUploadError(
        error?.message || 'Unable to process this PDF file. Please try another document.'
      );
    } finally {
      setIsProcessingUpload(false);
    }
  };

  const handleLoadSample = () => {
    setUploadError('');
    const existing = documents.find(
      (doc) => doc.id === SAMPLE_STUDY_DOCUMENT.id
    );
    if (existing) {
      setActiveDocId(existing.id);
      setCurrentPage(1);
      setHighlightExcerpt('');
      return;
    }

    setDocuments((prev) => [SAMPLE_STUDY_DOCUMENT, ...prev]);
    setActiveDocId(SAMPLE_STUDY_DOCUMENT.id);
    setCurrentPage(1);
    setHighlightExcerpt('');
  };

  const handleSelectDocument = (docId) => {
    setActiveDocId(docId);
    setCurrentPage(1);
    setHighlightExcerpt('');
    setUploadError('');
  };

  const handleResetWorkspace = () => {
    setActiveDocId(null);
    setCurrentPage(1);
    setHighlightExcerpt('');
    setUploadError('');
  };

  const handleSendQuestion = async ({ question, action = 'qa' }) => {
    if (!activeDocument || !question.trim() || isGenerating) return;

    const targetDoc = activeDocument;
    const priorHistory = conversationsByDoc[targetDoc.id] || [];

    const studentMessage = {
      id: `doc-msg-${Date.now()}-user`,
      role: 'student',
      text: question.trim(),
      timestamp: new Date().toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit',
      }),
    };

    setIsGenerating(true);
    setConversationsByDoc((prev) => ({
      ...prev,
      [targetDoc.id]: [...(prev[targetDoc.id] || []), studentMessage],
    }));

    try {
      const reply = await generateDocumentAnswer({
        document: targetDoc,
        question: question.trim(),
        history: [...priorHistory, studentMessage],
        action,
      });

      setConversationsByDoc((prev) => ({
        ...prev,
        [targetDoc.id]: [...(prev[targetDoc.id] || []), reply],
      }));
    } finally {
      setIsGenerating(false);
    }
  };

  const handleAskAboutTopic = (topic) => {
    setCurrentPage(topic.pageNumber);
    setHighlightExcerpt('');
    handleSendQuestion({
      question: `Explain "${topic.title}" from Page ${topic.pageNumber}.`,
      action: 'explain-topic',
    });
  };

  const handleJumpToPage = (pageNumber, excerpt = '') => {
    if (!activeDocument) return;
    const bounded = Math.max(1, Math.min(activeDocument.pageCount, pageNumber));
    setCurrentPage(bounded);
    setHighlightExcerpt(excerpt);
  };

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        section={`${routeMeta.section} • ${routeMeta.groupLabel}`}
        title={routeMeta.label}
        description={routeMeta.description}
        actions={
          activeDocument ? (
            <Button
              variant="secondary"
              size="sm"
              disabled={isProcessingUpload || isGenerating}
              onClick={handleResetWorkspace}
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Upload View</span>
            </Button>
          ) : null
        }
      />

      {activeDocument && uploadError ? (
        <div
          role="alert"
          className="rounded-lg bg-status-danger-bg border border-status-danger/30 px-4 py-2.5 flex items-center gap-2 text-xs text-status-danger-text"
        >
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{uploadError}</span>
        </div>
      ) : null}

      {!activeDocument ? (
        <DocumentUploadPanel
          onUploadFile={handleUploadFile}
          onLoadSample={handleLoadSample}
          isProcessing={isProcessingUpload}
          errorMessage={uploadError}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <DocumentViewerPanel
            documents={documents}
            activeDocument={activeDocument}
            currentPage={currentPage}
            highlightExcerpt={highlightExcerpt}
            isProcessingUpload={isProcessingUpload}
            onSelectDocument={handleSelectDocument}
            onChangePage={(pageNum) => {
              setCurrentPage(pageNum);
              setHighlightExcerpt('');
            }}
            onUploadAnother={handleUploadFile}
            onAskAboutTopic={handleAskAboutTopic}
          />

          <MaterialChatPanel
            activeDocument={activeDocument}
            messages={activeMessages}
            isGenerating={isGenerating}
            onSendQuestion={handleSendQuestion}
            onJumpToPage={handleJumpToPage}
          />
        </div>
      )}
    </div>
  );
}
