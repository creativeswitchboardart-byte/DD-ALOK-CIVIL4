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
  Download,
  FileText,
  FileUp,
  Loader2,
  Pencil,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {PHOTO_PLATE_ASSETS} from '../data/civilCatalog';
import type {InterviewQAItem, PhotoPlateId} from '../types/civil';
import {apiUrl} from '../utils/apiBase';
import {exportInterviewSheetToPdf} from '../utils/exportInterviewPdf';

interface UploadedSourceFile {
  id: string;
  name: string;
  sizeBytes: number;
  mimeType: string;
  dataUrl: string;
}

interface InterviewSheetViewProps {
  sheetTitle: string;
  onSheetTitleChange: (title: string) => void;
  items: InterviewQAItem[];
  onItemsChange: (items: InterviewQAItem[]) => void;
}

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
      svgEl.setAttribute('viewBox', '0 0 800 440');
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

function SafeDiagramThumb({svg}: {svg: string}) {
  const clean = useMemo(() => sanitizeInlineSvg(svg), [svg]);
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

export default function InterviewSheetView({
  sheetTitle,
  onSheetTitleChange,
  items,
  onItemsChange,
}: InterviewSheetViewProps) {
  const [queuedFiles, setQueuedFiles] = useState<UploadedSourceFile[]>([]);
  const [pastedQuestions, setPastedQuestions] = useState('');
  const [maxQuestions, setMaxQuestions] = useState<number>(6);
  const [appendMode, setAppendMode] = useState<boolean>(true);
  const [isDragging, setIsDragging] = useState(false);

  const [isProcessing, setIsProcessing] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [brokenPhotos, setBrokenPhotos] = useState<Record<string, boolean>>({});

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const ingestFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setError(null);

    const acceptedTypes = new Set([
      'application/pdf',
      'image/jpeg',
      'image/png',
      'image/webp',
    ]);

    const remainingSlots = Math.max(0, 5 - queuedFiles.length);
    const chosen = Array.from(fileList).slice(0, remainingSlots);

    if (chosen.length === 0) {
      setError('Maximum 5 files can be uploaded in a single extraction batch.');
      return;
    }

    for (const file of chosen) {
      if (!acceptedTypes.has(file.type)) {
        setError(
          `"${file.name}" is not supported. Upload PDF, JPG, PNG, or WebP files.`
        );
        continue;
      }
      if (file.size > 12 * 1024 * 1024) {
        setError(`"${file.name}" exceeds the 12 MB per-file limit.`);
        continue;
      }

      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setQueuedFiles((prev) => [
            ...prev.slice(0, 4),
            {
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
              name: file.name,
              sizeBytes: file.size,
              mimeType: file.type,
              dataUrl: reader.result as string,
            },
          ]);
        }
      };
      reader.readAsDataURL(file);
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

  const handleProcessUpload = async () => {
    if (queuedFiles.length === 0 && pastedQuestions.trim().length < 3) {
      setError(
        'Upload a PDF or photo containing questions, or type/paste questions below.'
      );
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      const response = await fetch(apiUrl('/api/civil/interview-sheet'), {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          files: queuedFiles.map((f) => ({name: f.name, dataUrl: f.dataUrl})),
          textQuestions: pastedQuestions,
          maxQuestions,
        }),
      });

      const payload = (await response.json()) as {
        sheetTitle?: string;
        items?: InterviewQAItem[];
        error?: string;
      };

      if (!response.ok || !Array.isArray(payload.items)) {
        throw new Error(
          payload.error || `Processing failed with status ${response.status}`
        );
      }

      if (payload.items.length === 0) {
        throw new Error(
          'No civil engineering questions were detected in the uploaded files. Try a clearer photo or paste the questions.'
        );
      }

      if (!appendMode || items.length === 0) {
        if (payload.sheetTitle) {
          onSheetTitleChange(payload.sheetTitle);
        }
        onItemsChange(payload.items);
      } else {
        onItemsChange([...items, ...payload.items]);
      }

      setQueuedFiles([]);
      setPastedQuestions('');
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to process uploaded files. Please try again.'
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleExportPdf = async () => {
    if (items.length === 0) return;
    setIsExporting(true);
    setError(null);
    try {
      await exportInterviewSheetToPdf(sheetTitle, items);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to build PDF file. Please try again.'
      );
    } finally {
      setIsExporting(false);
    }
  };

  const handleMoveItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    const [moved] = copy.splice(index, 1);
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
            Interview Q&amp;A PDF Builder
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Upload a PDF or photo of civil engineering questions (or handwritten notes).
            The studio extracts each question, writes a short interview-ready Indian
            Standard (IS) code answer, adds a custom CAD diagram and matching site
            photo, and exports a clean multi-page PDF.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {items.length > 0 && (
            <button
              type="button"
              onClick={() => onItemsChange([])}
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
                <span>Generating PDF...</span>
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

      {/* Upload PDF / Photos Panel */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-base font-semibold text-slate-900">
              01. Upload Question PDF or Photos
            </h2>
            <span className="font-mono text-xs text-slate-500">
              PDF, JPG, PNG, WebP · Up to 5 files (12 MB each)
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
            className={`flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-6 py-8 text-center transition-colors ${
              isDragging
                ? 'border-blue-600 bg-blue-50/70'
                : 'border-slate-300 bg-slate-50/60 hover:border-blue-400 hover:bg-slate-50'
            }`}
          >
            <FileUp className="h-7 w-7 text-blue-700" />
            <p className="mt-2.5 text-sm font-semibold text-slate-900">
              Drop question PDF or photos here, or click to browse
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Supports printed exam sheets, interview PDFs, textbook pages, and
              handwritten question photos
            </p>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="application/pdf,image/jpeg,image/png,image/webp"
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
                    {file.mimeType === 'application/pdf' ? (
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-blue-100 text-blue-800">
                        <FileText className="h-4 w-4" />
                      </div>
                    ) : (
                      <img
                        src={file.dataUrl}
                        alt={file.name}
                        className="h-9 w-9 shrink-0 rounded border border-slate-200 object-cover"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-slate-900">
                        {file.name}
                      </p>
                      <p className="font-mono text-[11px] text-slate-500">
                        {file.mimeType === 'application/pdf' ? 'PDF Document' : 'Image'} ·{' '}
                        {formatFileSize(file.sizeBytes)}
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

          {/* Optional Pasted Questions / Notes */}
          <div>
            <label
              htmlFor="pasted-interview-questions"
              className="mb-1.5 block text-xs font-medium text-slate-600"
            >
              Or paste additional civil engineering interview questions (optional)
            </label>
            <textarea
              id="pasted-interview-questions"
              rows={3}
              value={pastedQuestions}
              onChange={(e) => setPastedQuestions(e.target.value)}
              placeholder={
                '1. What is the minimum clear cover for footing, column, beam, and slab as per IS 456?\n2. Difference between one-way and two-way slab?\n3. What is the slump value for pumped concrete?'
              }
              className="w-full resize-none rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>

        {/* Configuration & Action Column */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-5 space-y-5">
          <div className="space-y-4">
            <h2 className="text-base font-semibold text-slate-900">
              02. Interview Sheet Settings
            </h2>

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
                  Questions per Upload
                </label>
                <select
                  id="max-questions-select"
                  value={maxQuestions}
                  onChange={(e) => setMaxQuestions(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                >
                  <option value={3}>Up to 3 questions</option>
                  <option value={5}>Up to 5 questions</option>
                  <option value={6}>Up to 6 questions</option>
                  <option value={8}>Up to 8 questions</option>
                  <option value={10}>Up to 10 questions</option>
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

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-600 space-y-1.5">
              <p className="font-semibold text-slate-900">
                What gets added to every extracted question:
              </p>
              <p>01. Short 20–30 second interview-ready spoken answer citing IS / IRC codes</p>
              <p>02. 3–4 quick-recall codal numbers, cover limits, and governing formula</p>
              <p>03. Custom vector CAD diagram + matching civil engineering site photo</p>
              <p>04. Clean A4 multi-page PDF export ready to revise or print</p>
            </div>
          </div>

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
                <span>Reading Files &amp; Drafting Diagrams...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                <span>Generate Short Interview Q&amp;As</span>
              </>
            )}
          </button>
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

      {/* Compiled Interview Q&A Deck Preview */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Compiled Interview Sheet Preview
            </h2>
            <p className="text-xs text-slate-500">
              {items.length} question{items.length === 1 ? '' : 's'} · Edit any short
              answer or swap site photos before clicking Export PDF.
            </p>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              disabled={isExporting}
              onClick={handleExportPdf}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900 whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download {sheetTitle.slice(0, 28)}.pdf</span>
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white px-6 py-14 text-center">
            <FileText className="mx-auto mb-3 h-7 w-7 text-slate-400" />
            <p className="text-sm font-semibold text-slate-800">
              Your interview PDF sheet is empty
            </p>
            <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-slate-500">
              Upload a question PDF or photo above, paste civil engineering questions,
              or click &ldquo;Add to PDF Sheet&rdquo; on any answer in the Workbench.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {items.map((item, idx) => {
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
                          Q{String(idx + 1).padStart(2, '0')}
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
                              Source: {item.sourceLabel}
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
                        disabled={idx === 0}
                        onClick={() => handleMoveItem(idx, -1)}
                        aria-label="Move question up"
                        className="rounded-md border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50 disabled:opacity-35"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === items.length - 1}
                        onClick={() => handleMoveItem(idx, 1)}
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
                    <div className="flex items-center justify-between gap-2">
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
                            <span className="mt-1 font-mono text-[10px] font-semibold text-blue-700">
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
                    {/* Left: CAD Diagram */}
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-slate-700">
                        Technical CAD Diagram · {item.diagramTitle}
                      </p>
                      <SafeDiagramThumb svg={item.diagramSvg} />
                    </div>

                    {/* Right: Site Reference Photo */}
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
                          className="rounded border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 focus:border-blue-600 focus:outline-none"
                        >
                          {plateOptions.map((opt) => (
                            <option key={opt.id} value={opt.id}>
                              {opt.discipline}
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
      </div>
    </section>
  );
}
