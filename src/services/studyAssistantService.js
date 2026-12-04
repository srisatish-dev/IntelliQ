/**
 * Simulated document-grounded Q&A service.
 * Consumes extracted page text produced by pdfProcessor.js and keeps response generation
 * cleanly separated for future FastAPI + Gemini API replacement.
 */

const STOP_WORDS = new Set([
  'the', 'is', 'a', 'an', 'of', 'in', 'to', 'for', 'and', 'or', 'on', 'with',
  'what', 'why', 'how', 'when', 'where', 'which', 'who', 'does', 'do', 'are',
  'can', 'you', 'me', 'this', 'that', 'these', 'those', 'about', 'from', 'it',
  'explain', 'summarize', 'summary', 'document', 'pdf', 'please', 'tell', 'more',
  'time', 'complexity', 'worst', 'best', 'average', 'case', 'value', 'example',
]);

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function tokenize(text = '') {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length >= 3 && !STOP_WORDS.has(token));
}

function splitSentences(text = '') {
  return text
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 12);
}

function hasWordToken(textLower, token) {
  const words = textLower.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/);
  return words.includes(token);
}

function scoreMatches(document, queryTokens) {
  const results = [];
  const pages = document.pages || [];

  // Prefer rarer, page-specific whole-word terms over generic cross-page terms.
  const pageFrequency = new Map();
  for (const token of queryTokens) {
    let count = 0;
    for (const page of pages) {
      if (hasWordToken((page.text || '').toLowerCase(), token)) {
        count += 1;
      }
    }
    pageFrequency.set(token, Math.max(1, count));
  }

  for (const page of pages) {
    const sentences = splitSentences(page.text);
    const pageLower = (page.text || '').toLowerCase();
    const headingLine = (page.text.split('\n')[0] || '').toLowerCase();

    for (const sentence of sentences) {
      const lower = sentence.toLowerCase();
      let score = 0;
      for (const token of queryTokens) {
        const specificity = pages.length / pageFrequency.get(token);
        if (hasWordToken(lower, token)) {
          score += 2.5 * specificity;
        } else if (lower.includes(token)) {
          score += 0.75 * specificity;
        }
        if (hasWordToken(headingLine, token)) {
          score += 2.0 * specificity;
        } else if (hasWordToken(pageLower, token)) {
          score += 0.5 * specificity;
        }
      }
      if (score > 0) {
        results.push({
          pageNumber: page.pageNumber,
          sentence,
          score,
        });
      }
    }
  }

  return results.sort((a, b) => b.score - a.score);
}

function getPreviousCitationPage(history = []) {
  for (let i = history.length - 1; i >= 0; i -= 1) {
    const citations = history[i]?.answer?.citations;
    if (citations && citations.length > 0) {
      return citations[0].pageNumber;
    }
  }
  return null;
}

function buildDocumentSummary(document) {
  const nonEmptyPages = (document.pages || []).filter(
    (p) => p.text && p.text.trim().length > 0
  );

  if (nonEmptyPages.length === 0) {
    return {
      heading: `Summary Unavailable: ${document.name}`,
      summary:
        'This PDF appears to contain scanned images or no extractable text layer, so an automated text summary cannot be generated in the browser prototype.',
      bullets: [
        `Document length: ${document.pageCount} page(s) (${document.sizeLabel}).`,
        'Try uploading a text-based PDF (such as exported lecture slides or notes).',
      ],
      citations: [],
      followUps: ['Upload another text-based PDF'],
    };
  }

  const bullets = nonEmptyPages.slice(0, 4).map((page) => {
    const sentences = splitSentences(page.text);
    const snippet =
      sentences.slice(0, 2).join(' ') || page.text.slice(0, 160).trim();
    return `Page ${page.pageNumber}: ${snippet}`;
  });

  const citations = nonEmptyPages.slice(0, 2).map((page) => {
    const sentences = splitSentences(page.text);
    return {
      pageNumber: page.pageNumber,
      excerpt: sentences[0] || page.text.slice(0, 140).trim(),
    };
  });

  const topicFollowUps = (document.detectedTopics || [])
    .slice(0, 2)
    .map((topic) => `Explain "${topic.title}" from Page ${topic.pageNumber}`);

  return {
    heading: `Document Summary: ${document.name}`,
    summary: `Extracted ${document.totalWords} words across ${document.pageCount} page${
      document.pageCount === 1 ? '' : 's'
    }. Here are the core points organized by page:`,
    bullets,
    citations,
    followUps: [
      ...topicFollowUps,
      'What are the most important formulas or definitions here?',
    ],
  };
}

function buildTopicOrQuestionAnswer(document, question, history, action) {
  const nonEmptyPages = (document.pages || []).filter(
    (p) => p.text && p.text.trim().length > 0
  );

  if (nonEmptyPages.length === 0) {
    return {
      heading: 'No Selectable Text Extracted',
      summary: `No readable text was found inside ${document.name}. Upload a text-based PDF to ask questions about its content.`,
      bullets: [],
      citations: [],
      followUps: [],
    };
  }

  const tokens = tokenize(question);
  const matches = tokens.length > 0 ? scoreMatches(document, tokens) : [];

  // Handle short follow-ups ("tell me more", "simplify", "give an example")
  if (matches.length === 0 && history.length > 0) {
    const prevPageNum = getPreviousCitationPage(history) || 1;
    const prevPage =
      nonEmptyPages.find((p) => p.pageNumber === prevPageNum) || nonEmptyPages[0];
    const sentences = splitSentences(prevPage.text);

    return {
      heading: `Follow-up Context (Page ${prevPage.pageNumber})`,
      summary: `Continuing from Page ${prevPage.pageNumber} of ${document.name}:`,
      bullets: sentences.slice(0, 3),
      citations: [
        {
          pageNumber: prevPage.pageNumber,
          excerpt: sentences[0] || prevPage.text.slice(0, 160).trim(),
        },
      ],
      followUps: [
        'Summarize the rest of the document',
        'Explain this concept in simpler words',
      ],
    };
  }

  if (matches.length === 0) {
    const availableTopics = (document.detectedTopics || [])
      .slice(0, 4)
      .map((t) => `${t.title} (Page ${t.pageNumber})`);

    return {
      heading: 'Topic Not Directly Found in Uploaded PDF',
      summary: `I searched all ${document.pageCount} page(s) of ${document.name} for "${question.trim()}", but could not find a direct match in the extracted text.`,
      bullets:
        availableTopics.length > 0
          ? availableTopics.map((item) => `Covered topic: ${item}`)
          : [
              `Preview from Page 1: ${splitSentences(nonEmptyPages[0].text)[0] || nonEmptyPages[0].text.slice(0, 140)}`,
            ],
      citations: [
        {
          pageNumber: nonEmptyPages[0].pageNumber,
          excerpt:
            splitSentences(nonEmptyPages[0].text)[0] ||
            nonEmptyPages[0].text.slice(0, 140).trim(),
        },
      ],
      followUps: [
        'Summarize the main points of this document.',
        ...(document.detectedTopics?.[0]
          ? [`Explain "${document.detectedTopics[0].title}"`]
          : []),
      ],
    };
  }

  // Deduplicate top excerpts across pages
  const topBullets = [];
  const citations = [];
  const seenSentence = new Set();
  const seenPage = new Set();

  for (const match of matches) {
    if (!seenSentence.has(match.sentence) && topBullets.length < 4) {
      seenSentence.add(match.sentence);
      topBullets.push(`Page ${match.pageNumber}: ${match.sentence}`);
    }
    if (!seenPage.has(match.pageNumber) && citations.length < 2) {
      seenPage.add(match.pageNumber);
      citations.push({
        pageNumber: match.pageNumber,
        excerpt: match.sentence,
      });
    }
    if (topBullets.length >= 4 && citations.length >= 2) break;
  }

  const primaryPage = citations[0]?.pageNumber || 1;
  const headingPrefix =
    action === 'explain-topic' ? 'Topic Explanation' : 'Answer from Document';

  return {
    heading: `${headingPrefix} (Ref: Page ${primaryPage})`,
    summary: `Based on the extracted text in ${document.name}, the most relevant explanation appears on Page ${primaryPage}:`,
    bullets: topBullets,
    citations,
    followUps: [
      `Tell me more about Page ${primaryPage}`,
      'Summarize the main points of this document.',
    ],
  };
}

/**
 * Generates a document-grounded mock response from extracted PDF text.
 *
 * @param {Object} params
 * @param {Object} params.document
 * @param {string} params.question
 * @param {Array} params.history
 * @param {'qa'|'summarize'|'explain-topic'} [params.action]
 */
export async function generateDocumentAnswer({
  document,
  question,
  history = [],
  action = 'qa',
}) {
  await delay(480);

  const qLower = question.toLowerCase();
  const isSummary =
    action === 'summarize' ||
    qLower.includes('summarize') ||
    qLower.includes('summary') ||
    qLower.includes('overview');

  const answer = isSummary
    ? buildDocumentSummary(document)
    : buildTopicOrQuestionAnswer(document, question, history, action);

  return {
    id: `doc-msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    role: 'assistant',
    documentId: document.id,
    documentName: document.name,
    timestamp: new Date().toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
    }),
    answer,
  };
}
