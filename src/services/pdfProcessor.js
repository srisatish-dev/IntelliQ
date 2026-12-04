import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export function formatFileSize(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function reconstructPageText(items) {
  if (!items || items.length === 0) return '';

  const lines = [];
  let currentLine = '';
  let lastY = null;

  for (const item of items) {
    const text = item.str || '';
    if (!text) continue;

    const y = item.transform ? Math.round(item.transform[5]) : null;
    if (lastY !== null && y !== null && Math.abs(y - lastY) > 4) {
      if (currentLine.trim()) {
        lines.push(currentLine.trim());
      }
      currentLine = text;
    } else {
      const needsSpace =
        currentLine.length > 0 &&
        !currentLine.endsWith(' ') &&
        !text.startsWith(' ');
      currentLine += (needsSpace ? ' ' : '') + text;
    }

    if (item.hasEOL) {
      if (currentLine.trim()) {
        lines.push(currentLine.trim());
      }
      currentLine = '';
      lastY = null;
    } else {
      lastY = y;
    }
  }

  if (currentLine.trim()) {
    lines.push(currentLine.trim());
  }

  return lines.join('\n').trim();
}

function extractTopicsFromPages(pages) {
  const candidates = [];
  const seen = new Set();

  for (const page of pages) {
    const lines = page.text
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean);

    for (const line of lines) {
      const words = line.split(/\s+/);
      const looksLikeHeading =
        words.length >= 2 &&
        words.length <= 9 &&
        line.length <= 64 &&
        !/[.?!,;]$/.test(line) &&
        (/^\d+(\.\d+)*\s+/.test(line) || /^[A-Z]/.test(line));

      if (looksLikeHeading) {
        const clean = line.replace(/^\d+(\.\d+)*\s*/, '').trim();
        const key = clean.toLowerCase();
        if (clean.length >= 4 && !seen.has(key)) {
          seen.add(key);
          candidates.push({
            title: clean,
            pageNumber: page.pageNumber,
          });
        }
      }
      if (candidates.length >= 8) break;
    }
    if (candidates.length >= 8) break;
  }

  return candidates;
}

/**
 * Extracts text content and basic metadata from an uploaded PDF file.
 * Kept isolated from Q&A generation so backend extraction can replace it later.
 *
 * @param {File} file
 */
export async function extractPdfDocument(file) {
  if (!file) {
    throw new Error('No file provided.');
  }

  const isPdf =
    file.type === 'application/pdf' ||
    file.name.toLowerCase().endsWith('.pdf');

  if (!isPdf) {
    throw new Error('Please upload a valid PDF (.pdf) document.');
  }

  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const pdf = await loadingTask.promise;

  const pages = [];
  let totalWords = 0;

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum += 1) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();
    const text = reconstructPageText(content.items);
    const wordCount = text ? text.split(/\s+/).filter(Boolean).length : 0;
    totalWords += wordCount;

    pages.push({
      pageNumber: pageNum,
      text,
      wordCount,
    });
  }

  const detectedTopics = extractTopicsFromPages(pages);

  return {
    id: `doc-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: file.name,
    sizeBytes: file.size,
    sizeLabel: formatFileSize(file.size),
    pageCount: pdf.numPages,
    totalWords,
    uploadedAt: new Date().toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
    }),
    status: totalWords > 0 ? 'ready' : 'no-text',
    pages,
    detectedTopics,
  };
}
