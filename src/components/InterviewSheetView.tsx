import {
  type ChangeEvent,
  type DragEvent,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Download,
  FileText,
  FileUp,
  Loader2,
  Pencil,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {DISCIPLINES, PHOTO_PLATE_ASSETS} from '../data/civilCatalog';
import {
  answerInterviewQuestionOffline,
  resolveDiagramSvg,
} from '../data/offlineCivilEngine';
import type {
  CivilDiscipline,
  InterviewQAItem,
  PhotoPlateId,
} from '../types/civil';
import {postJsonApi, shouldDefaultToOfflineEngine} from '../utils/apiBase';
import {exportInterviewSheetToPdf} from '../utils/exportInterviewPdf';
import {
  extractQuestionsFromPdfFile,
  extractQuestionsFromTextFile,
  splitTextIntoQuestions,
} from '../utils/extractQuestions';

interface UploadedSourceFile {
  id: string;
  file: File;
  name: string;
  sizeBytes: number;
  mimeType: string;
  previewUrl?: string;
}

interface InterviewSheetViewProps {
  sheetTitle: string;
  onSheetTitleChange: (title: string) => void;
  items: InterviewQAItem[];
  onItemsChange: (items: InterviewQAItem[]) => void;
}

type ProcessorEngine = 'offline' | 'ai';

const PAGE_SIZE = 20;

const ALLOWED_SVG_TAGS = new Set([
  'svg',
  'g',
  'defs',
  'marker',
  'pattern',
  'lineargradient',
  'radialgradient',
  'stop',
  'clippath',
  'rect',
  'circle',
  'ellipse',
  'line',
  'polyline',
  'polygon',
  'path',
  'text',
  'tspan',
  'title',
  'desc',
]);

function sanitizeInlineSvg(raw: string): string {
  if (!raw || typeof window === 'undefined') return '';
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(raw, 'image/svg+xml');
    const svgEl = doc.querySelector('svg');
    if (!svgEl || doc.querySelector('parsererror')) return '';

    const walk = (node: Element) => {
      for (const child of Array.from(node.children)) {
        if (!ALLOWED_SVG_TAGS.has(child.tagName.toLowerCase())) {
          child.remove();
          continue;
        }
        for (const attr of Array.from(child.attributes)) {
          const name = attr.name.toLowerCase();
          const val = attr.value.trim().toLowerCase();
          if (
            name.startsWith('on') ||
            ((name === 'href' || name === 'xlink:href') &&
              (val.startsWith('javascript:') ||
                val.startsWith('data:') ||
                val.startsWith('http')))
          ) {
            child.removeAttribute(attr.name);
          }
        }
        walk(child);
      }
    };
    walk(svgEl);
    if (!svgEl.getAttribute('viewBox')) {
      svgEl.setAttribute('viewBox', '0 0 800 480');
    }
    svgEl.removeAttribute('width');
    svgEl.removeAttribute('height');
    return new XMLSerializer().serializeToString(svgEl);
  } catch {
    return '';
  }
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') resolve(reader.result);
      else reject(new Error('Failed to read file'));
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

function SafeDiagramThumb({item}: {item: InterviewQAItem}) {
  const svgMarkup = resolveDiagramSvg(item);
  const clean = useMemo(() => sanitizeInlineSvg(svgMarkup), [svgMarkup]);
  if (!clean) {
    return (
      <div className="flex aspect-[16/9] w-full items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-xs text-slate-400">
        CAD diagram unavailable
      </div>
    );
  }
  return (
    <div
      className="cad-svg-stage cad-grid-paper overflow-hidden rounded-md border border-slate-200 p-2"
      dangerouslySetInnerHTML={{__html: clean}}
    />
  );
}

const STARTER_INTERVIEW_SERIES = [
  'What is highway camber and its recommended IRC:73 values for bituminous and concrete roads?',
  'Explain superelevation formula (e + f = V²/127R) and maximum limits per IRC:38.',
  'What are the minimum nominal clear cover requirements for slab, beam, column, and footing per IS 456:2000?',
  'What are the minimum and maximum longitudinal reinforcement and lateral tie rules for RCC columns per IS 456 & IS 13920?',
  'Differentiate between one-way slab and two-way slab with cranked bar detailing per IS 456.',
  'Explain the concrete slump cone test procedure and workability ranges per IS 1199:2018.',
  'What are the minimum formwork stripping times and curing periods for OPC concrete per IS 456 Cl. 11 & 13?',
  'How do you calculate Bar Bending Schedule (BBS) steel unit weight (D²/162) and bend deductions per IS 2502?',
  'Explain development length (Ld) and lap splice rules for tension and compression bars per IS 456 Cl. 26.2.',
  'Compare Standard Proctor vs Modified Proctor compaction tests and CBR per IS 2720.',
  'Explain Terzaghi and IS 6403 bearing capacity equations and water table correction.',
  'What are pile spacing, pile cap embedment, and initial/routine load test criteria per IS 2911?',
  'Explain stability checks (overturning, sliding, middle-third) and weep holes for a cantilever retaining wall.',
  'Compare English bond vs Flemish bond brickwork, modular brick size, and IS 1200 opening deductions.',
  'Explain bolted connection pitch, edge distance, and maximum slenderness ratio KL/r per IS 800:2007.',
  'List drinking water quality acceptable and permissible limits (pH, TDS, turbidity, hardness) per IS 10500:2012.',
  'What are concrete grade, crack width limit, and joint waterstop requirements for RCC water tanks per IS 3370:2021?',
  'Explain pre-tensioning vs post-tensioning and prestress losses per IS 1343:2012.',
];

export default function InterviewSheetView({
  sheetTitle,
  onSheetTitleChange,
  items,
  onItemsChange,
}: InterviewSheetViewProps) {
  const [processorEngine, setProcessorEngine] = useState<ProcessorEngine>(() =>
    shouldDefaultToOfflineEngine() ? 'offline' : 'offline'
  );
  const [queuedFiles, setQueuedFiles] = useState<UploadedSourceFile[]>([]);
  const [pastedQuestions, setPastedQuestions] = useState('');
  const [maxQuestions, setMaxQuestions] = useState<number>(1000);
  const [appendMode, setAppendMode] = useState<boolean>(true);
  const [isDragging, setIsDragging] = useState(false);

  const [isProcessing, setIsProcessing] = useState(false);
  const [processStatus, setProcessStatus] = useState<string>('');
  const [processPercent, setProcessPercent] = useState<number>(0);

  const [isExporting, setIsExporting] = useState(false);
  const [exportStatus, setExportStatus] = useState<string>('');
  const [exportRange, setExportRange] = useState<string>('all');

  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [brokenPhotos, setBrokenPhotos] = useState<Record<string, boolean>>({});

  // Search, filter & pagination for smooth handling of 1,000+ Q&As on Android & Web
  const [searchQuery, setSearchQuery] = useState('');
  const [disciplineFilter, setDisciplineFilter] = useState<
    'All Disciplines' | CivilDiscipline
  >('All Disciplines');
  const [currentPage, setCurrentPage] = useState(1);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const filteredIndexedItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items
      .map((item, globalIndex) => ({item, globalIndex}))
      .filter(({item}) => {
        if (
          disciplineFilter !== 'All Disciplines' &&
          item.discipline !== disciplineFilter
        ) {
          return false;
        }
        if (!q) return true;
        return (
          item.question.toLowerCase().includes(q) ||
          item.interviewAnswer.toLowerCase().includes(q) ||
          item.isCodes.some((c) => c.toLowerCase().includes(q))
        );
      });
  }, [items, searchQuery, disciplineFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredIndexedItems.length / PAGE_SIZE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const visiblePageItems = filteredIndexedItems.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  // Build export chunk choices when deck has > 100 items
  const exportRangeOptions = useMemo(() => {
    const opts: Array<{value: string; label: string; start: number; end: number}> = [
      {
        value: 'all',
        label: `All Questions (1–${items.length})`,
        start: 0,
        end: items.length,
      },
    ];
    if (items.length > 100) {
      const step = 100;
      for (let s = 0; s < items.length; s += step) {
        const e = Math.min(items.length, s + step);
        opts.push({
          value: `${s}-${e}`,
          label: `Part ${Math.floor(s / step) + 1} (Q${s + 1}–Q${e})`,
          start: s,
          end: e,
        });
      }
    }
    return opts;
  }, [items.length]);

  const ingestFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setError(null);

    const remainingSlots = Math.max(0, 8 - queuedFiles.length);
    const chosen = Array.from(fileList).slice(0, remainingSlots);
    if (chosen.length === 0) {
      setError('Maximum 8 files can be queued in a single batch.');
      return;
    }

    const added: UploadedSourceFile[] = [];
    let hasImageFile = false;

    for (const file of chosen) {
      const lower = file.name.toLowerCase();
      const isPdf =
        file.type === 'application/pdf' || lower.endsWith('.pdf');
      const isTxt =
        file.type === 'text/plain' ||
        file.type === 'text/csv' ||
        lower.endsWith('.txt') ||
        lower.endsWith('.csv');
      const isImg = ['image/jpeg', 'image/png', 'image/webp'].includes(
        file.type
      );

      if (!isPdf && !isTxt && !isImg) {
        setError(
          `"${file.name}" is not supported. Upload PDF, TXT, CSV, JPG, PNG, or WebP files.`
        );
        continue;
      }
      if (file.size > 40 * 1024 * 1024) {
        setError(`"${file.name}" exceeds the 40 MB per-file limit.`);
        continue;
      }
      if (isImg) hasImageFile = true;

      added.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        file,
        name: file.name,
        sizeBytes: file.size,
        mimeType: isPdf
          ? 'application/pdf'
          : isTxt
            ? 'text/plain'
            : file.type,
        previewUrl: isImg ? URL.createObjectURL(file) : undefined,
      });
    }

    if (added.length > 0) {
      setQueuedFiles((prev) => [...prev, ...added].slice(0, 8));
      // If user uploads photos on web, auto-switch to AI OCR mode (offline engine parses PDF/TXT/CSV/text)
      if (hasImageFile && !shouldDefaultToOfflineEngine()) {
        setProcessorEngine('ai');
        setMaxQuestions((prev) => Math.min(prev, 10));
      }
    }
  };

  const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    ingestFiles(e.target.files);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    ingestFiles(e.dataTransfer.files);
  };

  const runOfflineBatchEnrichment = async (
    rawQuestions: string[],
    sourceName: string
  ) => {
    const capped = rawQuestions.slice(0, Math.min(1200, maxQuestions));
    const built: InterviewQAItem[] = [];
    const total = capped.length;

    for (let i = 0; i < total; i++) {
      built.push(answerInterviewQuestionOffline(capped[i], i, sourceName));
      if ((i + 1) % 40 === 0 || i === total - 1) {
        setProcessStatus(
          `Adding IS-code answers, CAD diagrams & site photos (${i + 1} / ${total})...`
        );
        setProcessPercent(Math.round(((i + 1) / total) * 100));
        await new Promise((r) => setTimeout(r, 0));
      }
    }

    if (!appendMode || items.length === 0) {
      onItemsChange(built);
    } else {
      onItemsChange([...items, ...built]);
    }
    setCurrentPage(1);
    setExportRange('all');
  };

  const handleProcessUpload = async () => {
    if (queuedFiles.length === 0 && pastedQuestions.trim().length < 3) {
      setError(
        'Upload a PDF/TXT/CSV or photo containing questions, or paste your question list below.'
      );
      return;
    }

    setIsProcessing(true);
    setError(null);
    setProcessPercent(0);
    setProcessStatus('Starting extraction...');

    try {
      if (processorEngine === 'offline') {
        const extracted: string[] = [];
        const sourceLabels: string[] = [];
        let sawImageOnly = false;
        let sawScannedPdf = false;

        for (const qf of queuedFiles) {
          sourceLabels.push(qf.name);
          if (qf.mimeType === 'application/pdf') {
            setProcessStatus(`Reading PDF "${qf.name}"...`);
            const res = await extractQuestionsFromPdfFile(
              qf.file,
              maxQuestions,
              (prog) => {
                setProcessStatus(
                  `Reading "${qf.name}" — Page ${prog.currentPage} of ${prog.totalPages}...`
                );
                setProcessPercent(
                  Math.min(
                    45,
                    Math.round((prog.currentPage / Math.max(1, prog.totalPages)) * 45)
                  )
                );
              }
            );
            if (res.rawCharCount < 30 && res.pageCount > 0) {
              sawScannedPdf = true;
            }
            extracted.push(...res.questions);
          } else if (qf.mimeType === 'text/plain') {
            setProcessStatus(`Reading text file "${qf.name}"...`);
            const list = await extractQuestionsFromTextFile(qf.file, maxQuestions);
            extracted.push(...list);
          } else if (qf.mimeType.startsWith('image/')) {
            sawImageOnly = true;
          }
        }

        if (pastedQuestions.trim().length >= 3) {
          extracted.push(...splitTextIntoQuestions(pastedQuestions, maxQuestions));
          if (sourceLabels.length === 0) sourceLabels.push('Pasted Questions');
        }

        // Deduplicate combined questions across files
        const seen = new Set<string>();
        const uniqueQuestions: string[] = [];
        for (const q of extracted) {
          const key = q.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
          if (!key || seen.has(key)) continue;
          seen.add(key);
          uniqueQuestions.push(q);
          if (uniqueQuestions.length >= maxQuestions) break;
        }

        if (uniqueQuestions.length === 0) {
          if (sawImageOnly || sawScannedPdf) {
            throw new Error(
              sawImageOnly
                ? 'Handwritten/image photos require Live Gemini AI Vision mode (switch Engine Mode above to Live Gemini AI, or paste/upload a text-based PDF/TXT).'
                : 'This PDF appears to be scanned images without selectable text. Switch Engine Mode to Live Gemini AI (for up to 10 questions per batch) or upload a searchable PDF/TXT.'
            );
          }
          throw new Error(
            'No civil engineering questions were detected. Make sure questions are numbered (e.g. 1., Q1.) or end with a question mark (?).'
          );
        }

        const label =
          sourceLabels.length > 0
            ? sourceLabels.slice(0, 2).join(', ')
            : 'Offline IS-Code Batch';
        await runOfflineBatchEnrichment(uniqueQuestions, label);
        setQueuedFiles([]);
        setPastedQuestions('');
      } else {
        // Live Gemini AI mode (supports scanned PDFs & handwritten photos via backend)
        setProcessStatus('Uploading files to Gemini AI & drafting custom diagrams...');
        const filesPayload = await Promise.all(
          queuedFiles.slice(0, 5).map(async (f) => ({
            name: f.name,
            dataUrl: await fileToDataUrl(f.file),
          }))
        );

        const payload = await postJsonApi<{
          sheetTitle?: string;
          items?: InterviewQAItem[];
          error?: string;
        }>('/api/civil/interview-sheet', {
          files: filesPayload,
          textQuestions: pastedQuestions,
          maxQuestions: Math.min(10, Math.max(1, maxQuestions)),
        });

        if (!Array.isArray(payload.items) || payload.items.length === 0) {
          throw new Error(
            payload.error ||
              'No civil engineering questions were detected in the uploaded files.'
          );
        }

        if (!appendMode || items.length === 0) {
          if (payload.sheetTitle) onSheetTitleChange(payload.sheetTitle);
          onItemsChange(payload.items);
        } else {
          onItemsChange([...items, ...payload.items]);
        }

        setQueuedFiles([]);
        setPastedQuestions('');
        setCurrentPage(1);
      }
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to process uploaded files. Please try again.'
      );
    } finally {
      setIsProcessing(false);
      setProcessStatus('');
      setProcessPercent(0);
    }
  };

  const handleLoadStarterSeries = async () => {
    setIsProcessing(true);
    setError(null);
    try {
      await runOfflineBatchEnrichment(
        STARTER_INTERVIEW_SERIES,
        'Pre-Installed IS-Code Top 18'
      );
    } finally {
      setIsProcessing(false);
      setProcessStatus('');
      setProcessPercent(0);
    }
  };

  const handleExportPdf = async () => {
    if (items.length === 0) return;
    setIsExporting(true);
    setError(null);
    setExportStatus('Preparing diagrams & site photos...');

    try {
      const selectedOpt =
        exportRangeOptions.find((o) => o.value === exportRange) ??
        exportRangeOptions[0];

      await exportInterviewSheetToPdf(sheetTitle, items, {
        startIndex: selectedOpt.start,
        endIndex: selectedOpt.end,
        onProgress: (_cur, _tot, phase) => {
          setExportStatus(phase);
        },
      });
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to build PDF file. Try exporting a 100-question part if your device is low on memory.'
      );
    } finally {
      setIsExporting(false);
      setExportStatus('');
    }
  };

  const handleMoveItem = (globalIdx: number, direction: -1 | 1) => {
    const target = globalIdx + direction;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    const [moved] = copy.splice(globalIdx, 1);
    copy.splice(target, 0, moved);
    onItemsChange(copy);
  };

  const handleUpdateItem = (id: string, patch: Partial<InterviewQAItem>) => {
    onItemsChange(
      items.map((item) => (item.id === id ? {...item, ...patch} : item))
    );
  };

  const handleDeleteItem = (id: string) => {
    onItemsChange(items.filter((item) => item.id !== id));
    if (editingId === id) setEditingId(null);
  };

  const plateOptions = Object.values(PHOTO_PLATE_ASSETS);

  return (
    <section className="space-y-8">
      {/* Header & Export Bar */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
            Interview Q&amp;A PDF Builder (Up to 1,000+ Questions)
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Upload a civil engineering interview question PDF, TXT, CSV, or photo. Every
            question receives a short spoken IS-code interview answer, pre-installed CAD
            detailing diagram, and real site photograph—ready to export as a compact
            multi-page A4 PDF even completely offline.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {items.length > 100 && (
            <select
              aria-label="Select PDF export range"
              value={exportRange}
              onChange={(e) => setExportRange(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none"
            >
              {exportRangeOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          )}
          {items.length > 0 && (
            <button
              type="button"
              onClick={() => {
                onItemsChange([]);
                setCurrentPage(1);
                setExportRange('all');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear Sheet</span>
            </button>
          )}
          <button
            type="button"
            disabled={items.length === 0 || isExporting}
            onClick={handleExportPdf}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-50 whitespace-nowrap shrink-0"
          >
            {isExporting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>{exportStatus || 'Building PDF...'}</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                <span>Export PDF ({items.length})</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Upload PDF / Text / Photos Panel */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-base font-semibold text-slate-900">
              01. Upload 1–1,000+ Question PDF, TXT, CSV or Photos
            </h2>
            <span className="font-mono text-xs text-slate-500">
              PDF, TXT, CSV, JPG, PNG · Up to 40 MB
            </span>
          </div>

          {/* Dropzone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            className={`flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-6 py-7 text-center transition-colors ${
              isDragging
                ? 'border-blue-600 bg-blue-50/70'
                : 'border-slate-300 bg-slate-50/60 hover:border-blue-400 hover:bg-slate-50'
            }`}
          >
            <FileUp className="h-7 w-7 text-blue-700" />
            <p className="mt-2.5 text-sm font-semibold text-slate-900">
              Tap or drop interview question PDF / TXT / CSV / photos
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Handles huge 1,000-question civil engineering interview PDFs directly on
              your phone — no internet needed in Offline Engine mode
            </p>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="application/pdf,text/plain,text/csv,.txt,.csv,image/jpeg,image/png,image/webp"
              onChange={handleFileInputChange}
              className="hidden"
            />
          </div>

          {/* Queued Files Preview */}
          {queuedFiles.length > 0 && (
            <div className="divide-y divide-slate-100 rounded-lg border border-slate-200 bg-slate-50/60">
              {queuedFiles.map((file) => (
                <div
                  key={file.id}
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    {file.previewUrl ? (
                      <img
                        src={file.previewUrl}
                        alt={file.name}
                        className="h-9 w-9 shrink-0 rounded border border-slate-200 object-cover"
                      />
                    ) : (
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-blue-100 text-blue-800">
                        <FileText className="h-4 w-4" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-slate-900">
                        {file.name}
                      </p>
                      <p className="font-mono text-[11px] text-slate-500">
                        {file.mimeType === 'application/pdf'
                          ? 'PDF Document'
                          : file.mimeType === 'text/plain'
                            ? 'Text / CSV'
                            : 'Image'}{' '}
                        · {formatFileSize(file.sizeBytes)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setQueuedFiles((prev) =>
                        prev.filter((item) => item.id !== file.id)
                      )
                    }
                    aria-label={`Remove ${file.name}`}
                    className="rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Optional Pasted Questions */}
          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label
                htmlFor="pasted-interview-questions"
                className="block text-xs font-medium text-slate-600"
              >
                Or paste numbered interview questions (supports 1–1,000+ lines)
              </label>
              <button
                type="button"
                disabled={isProcessing}
                onClick={handleLoadStarterSeries}
                className="text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap shrink-0"
              >
                + Load Top 18 IS-Code Q&amp;As
              </button>
            </div>
            <textarea
              id="pasted-interview-questions"
              rows={3}
              value={pastedQuestions}
              onChange={(e) => setPastedQuestions(e.target.value)}
              placeholder={
                '1. What is camber in highway engineering?\n2. Minimum clear cover for footing, column, beam, and slab per IS 456?\n3. Difference between one-way and two-way slab?\n4. What is the slump value for pumped concrete?'
              }
              className="w-full resize-none rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>

        {/* Configuration & Action Column */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-5 space-y-5">
          <div className="space-y-4">
            <h2 className="text-base font-semibold text-slate-900">
              02. Processing Engine &amp; PDF Settings
            </h2>

            {/* Engine Mode Selector */}
            <div>
              <span className="mb-1.5 block text-xs font-medium text-slate-600">
                Processing Engine
              </span>
              <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-slate-200 bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => {
                    setProcessorEngine('offline');
                    setMaxQuestions(1000);
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-semibold transition-colors ${
                    processorEngine === 'offline'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Cpu className="h-3.5 w-3.5 text-blue-700 shrink-0" />
                  <span className="truncate">Offline (1,000+ Qs)</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProcessorEngine('ai');
                    setMaxQuestions((prev) => Math.min(prev, 10));
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-semibold transition-colors ${
                    processorEngine === 'ai'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5 text-blue-700 shrink-0" />
                  <span className="truncate">Live Gemini AI</span>
                </button>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">
                {processorEngine === 'offline'
                  ? 'Pre-installed on-device IS-code library + 18 CAD diagrams + 12 site photos. Processes up to 1,000+ PDF/TXT questions instantly offline.'
                  : 'Cloud Gemini Vision mode reads handwritten/scanned photos (requires public server URL in APK; up to 10 questions per batch).'}
              </p>
            </div>

            <div>
              <label
                htmlFor="pdf-sheet-title"
                className="mb-1.5 block text-xs font-medium text-slate-600"
              >
                Export PDF Document Title
              </label>
              <input
                id="pdf-sheet-title"
                type="text"
                value={sheetTitle}
                onChange={(e) => onSheetTitleChange(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="max-questions-select"
                  className="mb-1.5 block text-xs font-medium text-slate-600"
                >
                  Max Questions to Extract
                </label>
                <select
                  id="max-questions-select"
                  value={maxQuestions}
                  onChange={(e) => setMaxQuestions(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                >
                  {processorEngine === 'offline' ? (
                    <>
                      <option value={50}>Up to 50 questions</option>
                      <option value={200}>Up to 200 questions</option>
                      <option value={500}>Up to 500 questions</option>
                      <option value={1000}>Up to 1,000 questions</option>
                      <option value={1200}>Up to 1,200 questions</option>
                    </>
                  ) : (
                    <>
                      <option value={5}>Up to 5 questions</option>
                      <option value={8}>Up to 8 questions</option>
                      <option value={10}>Up to 10 questions</option>
                    </>
                  )}
                </select>
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-medium text-slate-600">
                  Sheet Merge Mode
                </span>
                <div className="flex rounded-lg border border-slate-200 bg-slate-100 p-0.5">
                  <button
                    type="button"
                    onClick={() => setAppendMode(true)}
                    className={`flex-1 rounded-md py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      appendMode
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Append
                  </button>
                  <button
                    type="button"
                    onClick={() => setAppendMode(false)}
                    className={`flex-1 rounded-md py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      !appendMode
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Replace
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            {isProcessing && processPercent > 0 && (
              <div className="space-y-1">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full bg-blue-700 transition-all duration-150"
                    style={{width: `${processPercent}%`}}
                  />
                </div>
                <p className="font-mono text-[11px] text-slate-600">
                  {processStatus}
                </p>
              </div>
            )}

            <button
              type="button"
              disabled={
                isProcessing ||
                (queuedFiles.length === 0 && pastedQuestions.trim().length < 3)
              }
              onClick={handleProcessUpload}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>{processStatus || 'Processing Questions...'}</span>
                </>
              ) : (
                <>
                  {processorEngine === 'offline' ? (
                    <Cpu className="h-4 w-4" />
                  ) : (
                    <Sparkles className="h-4 w-4" />
                  )}
                  <span>
                    {processorEngine === 'offline'
                      ? 'Enrich All Questions Offline (IS Codes + CAD + Photos)'
                      : 'Generate Short Interview Q&As with Gemini AI'}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Explicit Error Message */}
      {error && (
        <div
          role="alert"
          className="flex items-start justify-between gap-4 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3.5 text-sm text-amber-950"
        >
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <div>
              <p className="font-semibold">Processing Error</p>
              <p className="mt-0.5 text-xs leading-relaxed text-amber-900">
                {error}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setError(null)}
            aria-label="Dismiss error"
            className="text-amber-700 hover:text-amber-950"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Compiled Interview Q&A Deck Preview (Paginated for 1,000+ Questions) */}
      <div className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Compiled Interview Sheet Preview
            </h2>
            <p className="text-xs text-slate-500">
              Showing {visiblePageItems.length} of {filteredIndexedItems.length}{' '}
              matching ({items.length} total) · Page {safePage} of {totalPages}
            </p>
          </div>

          {items.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Filter Q&As or IS code..."
                  className="w-48 rounded-md border border-slate-300 bg-white py-1.5 pl-8 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                />
              </div>
              <select
                aria-label="Filter interview items by discipline"
                value={disciplineFilter}
                onChange={(e) => {
                  setDisciplineFilter(
                    e.target.value as 'All Disciplines' | CivilDiscipline
                  );
                  setCurrentPage(1);
                }}
                className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-blue-600 focus:outline-none"
              >
                {DISCIPLINES.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Top Pagination Bar when > 20 items */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 rounded border border-slate-200 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Previous 20</span>
            </button>
            <span className="font-mono text-slate-600">
              Page {safePage} / {totalPages} · Q{(safePage - 1) * PAGE_SIZE + 1}–Q
              {Math.min(safePage * PAGE_SIZE, filteredIndexedItems.length)}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1 rounded border border-slate-200 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              <span>Next 20</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {items.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white px-6 py-14 text-center">
            <FileText className="mx-auto mb-3 h-7 w-7 text-slate-400" />
            <p className="text-sm font-semibold text-slate-800">
              Your interview PDF sheet is empty
            </p>
            <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-slate-500">
              Upload a PDF/TXT containing up to 1,000+ civil engineering questions
              above, paste your question bank, or click &ldquo;Load Top 18 IS-Code
              Q&amp;As&rdquo; to preview instant offline enrichment.
            </p>
          </div>
        ) : visiblePageItems.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center text-xs text-slate-500">
            No questions match your current filter. Clear the search box to see all{' '}
            {items.length} questions.
          </div>
        ) : (
          <div className="space-y-6">
            {visiblePageItems.map(({item, globalIndex}) => {
              const plate =
                PHOTO_PLATE_ASSETS[item.photoPlateId] ?? PHOTO_PLATE_ASSETS.rcc_rebar;
              const isEditing = editingId === item.id;

              return (
                <article
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5"
                >
                  {/* Card Top Bar */}
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono font-semibold text-slate-900">
                          Q{String(globalIndex + 1).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.discipline}</span>
                        {item.isCodes.length > 0 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono text-blue-800">
                              {item.isCodes.join(' / ')}
                            </span>
                          </>
                        )}
                        {item.sourceLabel && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="truncate text-slate-400">
                              {item.sourceLabel}
                            </span>
                          </>
                        )}
                      </div>

                      {isEditing ? (
                        <input
                          type="text"
                          value={item.question}
                          onChange={(e) =>
                            handleUpdateItem(item.id, {question: e.target.value})
                          }
                          className="w-full rounded-md border border-blue-400 px-3 py-1.5 text-base font-semibold text-slate-900 focus:outline-none"
                        />
                      ) : (
                        <h3 className="text-base font-semibold leading-snug text-slate-900 sm:text-lg">
                          {item.question}
                        </h3>
                      )}
                    </div>

                    {/* Reorder / Edit / Delete Controls */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        disabled={globalIndex === 0}
                        onClick={() => handleMoveItem(globalIndex, -1)}
                        aria-label="Move question up"
                        className="rounded-md border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50 disabled:opacity-35"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={globalIndex === items.length - 1}
                        onClick={() => handleMoveItem(globalIndex, 1)}
                        aria-label="Move question down"
                        className="rounded-md border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50 disabled:opacity-35"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setEditingId(isEditing ? null : item.id)
                        }
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
                      >
                        {isEditing ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-700" />
                            <span>Done</span>
                          </>
                        ) : (
                          <>
                            <Pencil className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteItem(item.id)}
                        aria-label="Remove question from PDF sheet"
                        className="rounded-md border border-slate-200 p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Short Interview Answer Block */}
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Short Interview Answer
                      </span>
                      {item.formula && item.formula.trim() && (
                        <span className="font-mono text-xs font-semibold text-amber-800">
                          {item.formula}
                        </span>
                      )}
                    </div>

                    {isEditing ? (
                      <textarea
                        rows={3}
                        value={item.interviewAnswer}
                        onChange={(e) =>
                          handleUpdateItem(item.id, {
                            interviewAnswer: e.target.value,
                          })
                        }
                        className="w-full rounded-md border border-blue-400 bg-white px-3 py-2 text-sm leading-relaxed text-slate-900 focus:outline-none"
                      />
                    ) : (
                      <p className="text-[15px] leading-relaxed text-slate-900">
                        {item.interviewAnswer}
                      </p>
                    )}

                    {item.keyPoints && item.keyPoints.length > 0 && (
                      <ul className="grid grid-cols-1 gap-1.5 border-t border-slate-200/80 pt-3 sm:grid-cols-2">
                        {item.keyPoints.map((kp, kIdx) => (
                          <li
                            key={kIdx}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"
                          >
                            <span className="mt-0.5 font-mono text-[10px] font-semibold text-blue-700">
                              {String(kIdx + 1).padStart(2, '0')}
                            </span>
                            <span>{kp}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Side-by-Side CAD Diagram & Site Photo */}
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-slate-700">
                        Technical CAD Diagram · {item.diagramTitle}
                      </p>
                      <SafeDiagramThumb item={item} />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-xs font-semibold text-slate-700">
                          Site Photo · {plate.title}
                        </p>
                        <select
                          aria-label="Change site reference photo"
                          value={item.photoPlateId}
                          onChange={(e) =>
                            handleUpdateItem(item.id, {
                              photoPlateId: e.target.value as PhotoPlateId,
                            })
                          }
                          className="max-w-[170px] rounded border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 focus:border-blue-600 focus:outline-none"
                        >
                          {plateOptions.map((opt) => (
                            <option key={opt.id} value={opt.id}>
                              {opt.title.slice(0, 32)}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="relative overflow-hidden rounded-md border border-slate-200 bg-slate-900">
                        {!brokenPhotos[plate.id] ? (
                          <img
                            src={plate.src}
                            alt={plate.title}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setBrokenPhotos((prev) => ({
                                ...prev,
                                [plate.id]: true,
                              }))
                            }
                            className="aspect-[16/9] w-full object-cover"
                          />
                        ) : (
                          <div className="flex aspect-[16/9] w-full flex-col items-center justify-center p-4 text-center text-slate-300">
                            <Camera className="mb-1.5 h-6 w-6 text-slate-400" />
                            <p className="text-xs">{plate.title}</p>
                          </div>
                        )}
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent px-3 pb-2.5 pt-8">
                          <p className="text-xs leading-snug text-slate-100">
                            {item.photoCaption}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Bottom Pagination Bar */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => {
                setCurrentPage((p) => Math.max(1, p - 1));
                window.scrollTo({top: 420, behavior: 'smooth'});
              }}
              className="inline-flex items-center gap-1 rounded border border-slate-200 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Previous 20</span>
            </button>
            <span className="font-mono text-slate-600">
              Page {safePage} of {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => {
                setCurrentPage((p) => Math.min(totalPages, p + 1));
                window.scrollTo({top: 420, behavior: 'smooth'});
              }}
              className="inline-flex items-center gap-1 rounded border border-slate-200 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              <span>Next 20</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
