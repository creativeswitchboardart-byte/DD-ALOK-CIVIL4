import {GlobalWorkerOptions, getDocument} from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

// Point PDF.js to the locally bundled worker so PDF text extraction works 100% offline in Android APK
GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export interface ExtractionProgress {
  stage: 'reading' | 'parsing';
  currentPage: number;
  totalPages: number;
  questionsFound: number;
}

const QUESTION_START_REGEX =
  /^(?:(?:q(?:uestion)?\s*\.?\s*\d{1,4}|\d{1,4})\s*[).:\-–]|[\u2022\u25CF\u25AA*\-]\s+)/i;

const ANSWER_PREFIX_REGEX =
  /^(?:ans(?:wer)?|sol(?:ution)?|explanation)\s*[.:\-–]/i;

const NOISE_LINE_REGEX =
  /^(?:page\s+\d+(?:\s+of\s+\d+)?|\d+\s*$|www\.|http|copyright|all rights reserved|civil engineering interview questions)/i;

function cleanQuestionText(raw: string): string {
  return raw
    .replace(QUESTION_START_REGEX, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function isLikelyQuestion(line: string): boolean {
  if (line.length < 8 || line.length > 420) return false;
  if (NOISE_LINE_REGEX.test(line)) return false;
  if (ANSWER_PREFIX_REGEX.test(line)) return false;
  return true;
}

/**
 * Splits raw extracted PDF / TXT / CSV / pasted text into up to maxLimit clean civil engineering questions.
 * Handles numbered lists (1., Q1., Q.1, 1)), question-mark-ended prompts, and multi-line wrapped questions,
 * while skipping inline "Ans:" paragraphs when a Q&A bank PDF is uploaded.
 */
export function splitTextIntoQuestions(
  rawText: string,
  maxLimit = 1200
): string[] {
  const normalized = (rawText || '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n');

  const rawLines = normalized
    .split('\n')
    .map((l) => l.replace(/\s+/g, ' ').trim())
    .filter(Boolean);

  const candidates: string[] = [];
  let current = '';
  let insideAnswerBlock = false;

  const flushCurrent = () => {
    const cleaned = cleanQuestionText(current);
    if (isLikelyQuestion(cleaned)) {
      candidates.push(cleaned);
    }
    current = '';
  };

  for (const line of rawLines) {
    if (NOISE_LINE_REGEX.test(line)) continue;

    // Detect "Ans:" / "Answer:" lines in uploaded Q&A PDFs so we don't treat answers as separate questions
    if (ANSWER_PREFIX_REGEX.test(line)) {
      if (current) flushCurrent();
      insideAnswerBlock = true;
      continue;
    }

    const startsNumbered = QUESTION_START_REGEX.test(line);
    const endsWithQuestionMark = line.endsWith('?');
    const startsInterrogative =
      /^(?:what|why|how|when|where|which|explain|define|compare|differentiate|distinguish|state|list|write|calculate|derive|describe|give|mention|name)\b/i.test(
        line
      );

    if (startsNumbered) {
      if (current) flushCurrent();
      insideAnswerBlock = false;
      current = line;
      if (endsWithQuestionMark) {
        flushCurrent();
      }
      continue;
    }

    if (insideAnswerBlock) {
      // Exit answer block if a clear new question appears even without numbering
      if (endsWithQuestionMark || startsInterrogative) {
        insideAnswerBlock = false;
        current = line;
        if (endsWithQuestionMark) {
          flushCurrent();
        }
      }
      continue;
    }

    if (!current) {
      current = line;
      if (endsWithQuestionMark) {
        flushCurrent();
      }
    } else if (
      current.endsWith('?') ||
      (startsInterrogative && current.length > 25)
    ) {
      flushCurrent();
      current = line;
      if (endsWithQuestionMark) {
        flushCurrent();
      }
    } else if (current.length + line.length < 240) {
      // Join wrapped line of same question
      current = `${current} ${line}`;
      if (endsWithQuestionMark) {
        flushCurrent();
      }
    } else {
      flushCurrent();
      current = line;
    }
  }

  if (current) flushCurrent();

  // Deduplicate (case-insensitive) and cap at maxLimit
  const seen = new Set<string>();
  const unique: string[] = [];

  for (const q of candidates) {
    const key = q.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    if (!key || key.length < 6 || seen.has(key)) continue;
    seen.add(key);
    unique.push(q);
    if (unique.length >= maxLimit) break;
  }

  return unique;
}

/**
 * Extracts text from a PDF File 100% locally in the browser / Android WebView using pdfjs-dist,
 * reconstructing visual lines via Y-coordinate grouping so 1,000+ question PDFs split cleanly.
 */
export async function extractQuestionsFromPdfFile(
  file: File,
  maxLimit = 1200,
  onProgress?: (progress: ExtractionProgress) => void
): Promise<{questions: string[]; pageCount: number; rawCharCount: number}> {
  const buffer = await file.arrayBuffer();
  const loadingTask = getDocument({
    data: new Uint8Array(buffer),
    useSystemFonts: true,
  });
  const pdf = await loadingTask.promise;
  const totalPages = pdf.numPages;

  const pageTexts: string[] = [];
  let rawCharCount = 0;

  for (let p = 1; p <= totalPages; p++) {
    const page = await pdf.getPage(p);
    const content = await page.getTextContent();

    // Group PDF text items into horizontal lines using rounded Y coordinate
    const lineBuckets: Array<{y: number; chunks: Array<{x: number; str: string}>}> = [];

    for (const rawItem of content.items) {
      const item = rawItem as {str?: string; transform?: number[]};
      const str = (item.str || '').trim();
      if (!str) continue;
      const x = item.transform?.[4] ?? 0;
      const y = item.transform?.[5] ?? 0;

      let bucket = lineBuckets.find((b) => Math.abs(b.y - y) <= 3.5);
      if (!bucket) {
        bucket = {y, chunks: []};
        lineBuckets.push(bucket);
      }
      bucket.chunks.push({x, str});
    }

    // Sort top-to-bottom (descending Y in PDF coords) and left-to-right (ascending X)
    lineBuckets.sort((a, b) => b.y - a.y);
    const lines = lineBuckets.map((b) =>
      b.chunks
        .sort((a, c) => a.x - c.x)
        .map((c) => c.str)
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim()
    );

    const pageStr = lines.join('\n');
    rawCharCount += pageStr.length;
    pageTexts.push(pageStr);

    if (onProgress && (p % 3 === 0 || p === totalPages)) {
      onProgress({
        stage: 'reading',
        currentPage: p,
        totalPages,
        questionsFound: 0,
      });
    }

    // Yield briefly on huge PDFs so mobile UI stays responsive
    if (p % 10 === 0) {
      await new Promise((r) => setTimeout(r, 0));
    }
  }

  const combined = pageTexts.join('\n');
  const questions = splitTextIntoQuestions(combined, maxLimit);

  if (onProgress) {
    onProgress({
      stage: 'parsing',
      currentPage: totalPages,
      totalPages,
      questionsFound: questions.length,
    });
  }

  return {questions, pageCount: totalPages, rawCharCount};
}

/**
 * Extracts questions from a plain text (.txt) or CSV (.csv) file locally.
 */
export async function extractQuestionsFromTextFile(
  file: File,
  maxLimit = 1200
): Promise<string[]> {
  const text = await file.text();
  if (file.name.toLowerCase().endsWith('.csv')) {
    const lines = text
      .split(/\r?\n/)
      .map((line) => {
        const firstCell = line.split(',')[0] || '';
        return firstCell.replace(/^"+|"+$/g, '').trim();
      })
      .filter((l) => l.length >= 8 && !/^question$/i.test(l));
    return splitTextIntoQuestions(lines.join('\n'), maxLimit);
  }
  return splitTextIntoQuestions(text, maxLimit);
}
