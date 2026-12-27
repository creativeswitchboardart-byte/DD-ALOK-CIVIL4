import {
  type ChangeEvent,
  type FormEvent,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Camera,
  Check,
  Columns2,
  Copy,
  Cpu,
  FileImage,
  FilePlus2,
  FileUp,
  Loader2,
  Printer,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import CadDiagramViewer from './components/CadDiagramViewer';
import FieldPhotoViewer from './components/FieldPhotoViewer';
import FieldPlatesGallery from './components/FieldPlatesGallery';
import InterviewSheetView from './components/InterviewSheetView';
import IsCodeDirectoryView from './components/IsCodeDirectoryView';
import SavedBriefsView from './components/SavedBriefsView';
import {
  DEFAULT_QUESTION,
  DEFAULT_SHOWCASE_BRIEF,
  DISCIPLINES,
  IS_CODE_DIRECTORY,
  QUICK_SAMPLE_QUESTIONS,
} from './data/civilCatalog';
import {answerCivilQuestionOffline} from './data/offlineCivilEngine';
import type {
  CivilDiscipline,
  EngineeringBrief,
  InterviewQAItem,
  IsCodeDirectoryEntry,
  PhotoPlateAsset,
  SavedBriefRecord,
} from './types/civil';
import {
  ApiConnectionError,
  getApiBaseUrl,
  isNativeAndroidApp,
  postJsonApi,
  setCustomApiBaseUrl,
  shouldDefaultToOfflineEngine,
  testBackendHealth,
} from './utils/apiBase';

type ActiveView = 'workbench' | 'interview' | 'codes' | 'plates' | 'saved';
type VisualTab = 'diagram' | 'photo' | 'split';
type EngineMode = 'offline' | 'online';

const STORAGE_KEY = 'is_draft_studio_saved_briefs_v1';
const INTERVIEW_STORAGE_KEY = 'is_draft_studio_interview_sheet_v1';

function briefToInterviewItem(
  question: string,
  brief: EngineeringBrief,
  sourceLabel = 'Workbench Brief'
): InterviewQAItem {
  const firstPlate = brief.photoPlates?.[0];
  return {
    id: `qa-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    question,
    discipline: brief.discipline,
    interviewAnswer: brief.summary,
    keyPoints: brief.explanationSteps
      .slice(0, 4)
      .map((s) => `${s.heading} (${s.clauseRef})`),
    isCodes: brief.isCodes.map((c) => `${c.code} ${c.clauses}`),
    formula: brief.formulas?.[0]?.expression || '',
    diagramTitle: brief.diagram.title,
    diagramSvg: brief.diagram.svgMarkup,
    photoPlateId: firstPlate?.plateId ?? 'rcc_rebar',
    photoCaption:
      firstPlate?.relevanceNote ||
      'Site reference plate illustrating field detailing.',
    sourceLabel,
  };
}

function loadInterviewSheet(): {title: string; items: InterviewQAItem[]} {
  try {
    const raw = localStorage.getItem(INTERVIEW_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as {
        title?: string;
        items?: InterviewQAItem[];
      };
      if (Array.isArray(parsed.items)) {
        return {
          title:
            parsed.title || 'Civil Engineering IS-Code Interview Q&A Pack',
          items: parsed.items,
        };
      }
    }
  } catch {
    // Fallback to starter sample item
  }
  return {
    title: 'Civil Engineering IS-Code Interview Q&A Pack',
    items: [
      briefToInterviewItem(
        DEFAULT_QUESTION,
        DEFAULT_SHOWCASE_BRIEF,
        'Starter Sample'
      ),
    ],
  };
}

function loadSavedBriefs(): SavedBriefRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('workbench');
  const [selectedDiscipline, setSelectedDiscipline] = useState<
    'All Disciplines' | CivilDiscipline
  >('All Disciplines');
  const [codeFocus, setCodeFocus] = useState<string>('');
  const [questionInput, setQuestionInput] = useState<string>('');
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
  const [attachedFileName, setAttachedFileName] = useState<string>('');

  const [currentQuestion, setCurrentQuestion] = useState<string>(DEFAULT_QUESTION);
  const [currentBrief, setCurrentBrief] = useState<EngineeringBrief>(
    DEFAULT_SHOWCASE_BRIEF
  );
  const [currentAttachedPreview, setCurrentAttachedPreview] = useState<
    string | undefined
  >(undefined);
  const [isDefaultShowcase, setIsDefaultShowcase] = useState<boolean>(true);

  const [engineMode, setEngineMode] = useState<EngineMode>(() =>
    shouldDefaultToOfflineEngine() ? 'offline' : 'online'
  );
  const [visualTab, setVisualTab] = useState<VisualTab>('diagram');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isConnectionError, setIsConnectionError] = useState<boolean>(false);
  const [serverUrlInput, setServerUrlInput] = useState<string>(() =>
    getApiBaseUrl()
  );
  const [serverStatusNote, setServerStatusNote] = useState<string | null>(null);
  const [testingServer, setTestingServer] = useState<boolean>(false);
  const [lastFailedQuestion, setLastFailedQuestion] = useState<string>('');
  const [followUpInput, setFollowUpInput] = useState<string>('');
  const [copiedAnswer, setCopiedAnswer] = useState<boolean>(false);
  const [addedToSheetFeedback, setAddedToSheetFeedback] =
    useState<boolean>(false);
  const [shortInterviewMode, setShortInterviewMode] = useState<boolean>(false);
  const [savedBriefs, setSavedBriefs] = useState<SavedBriefRecord[]>(() =>
    loadSavedBriefs()
  );
  const [interviewSheetTitle, setInterviewSheetTitle] = useState<string>(
    () => loadInterviewSheet().title
  );
  const [interviewItems, setInterviewItems] = useState<InterviewQAItem[]>(
    () => loadInterviewSheet().items
  );

  const composerInputRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedBriefs.slice(0, 20)));
    } catch {
      // Ignore storage quota issues
    }
  }, [savedBriefs]);

  useEffect(() => {
    try {
      // Strip redundant SVG strings when diagramId is present so large interview decks fit comfortably in localStorage
      const compactItems = interviewItems.slice(0, 300).map((it) =>
        it.diagramId ? {...it, diagramSvg: ''} : it
      );
      localStorage.setItem(
        INTERVIEW_STORAGE_KEY,
        JSON.stringify({
          title: interviewSheetTitle,
          items: compactItems,
        })
      );
    } catch {
      // Fallback: save first 40 items if quota exceeded
      try {
        const tiny = interviewItems.slice(0, 40).map((it) =>
          it.diagramId ? {...it, diagramSvg: ''} : it
        );
        localStorage.setItem(
          INTERVIEW_STORAGE_KEY,
          JSON.stringify({title: interviewSheetTitle, items: tiny})
        );
      } catch {
        // Ignore storage quota issues
      }
    }
  }, [interviewSheetTitle, interviewItems]);

  const handleImageAttach = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setErrorMessage('Please attach a JPEG, PNG, or WebP site photograph or sketch.');
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setErrorMessage('Attached image must be smaller than 4 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAttachedImage(reader.result);
        setAttachedFileName(file.name);
        setErrorMessage(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const clearAttachment = () => {
    setAttachedImage(null);
    setAttachedFileName('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const submitEngineeringQuestion = async (options: {
    question: string;
    discipline?: 'All Disciplines' | CivilDiscipline;
    code?: string;
    isFollowUp?: boolean;
    imageOverride?: string | null;
    forceEngine?: EngineMode;
  }) => {
    const trimmed = options.question.trim();
    if (!trimmed) {
      setErrorMessage('Enter a civil engineering question to generate an IS-code brief and diagram.');
      return;
    }

    const activeEngine = options.forceEngine ?? engineMode;
    const imageToSend =
      options.imageOverride !== undefined ? options.imageOverride : attachedImage;

    setActiveView('workbench');
    setErrorMessage(null);
    setIsConnectionError(false);
    setServerStatusNote(null);

    // Pre-installed Offline IS-Code Library (instant, works 100% standalone inside Android APK)
    if (activeEngine === 'offline') {
      const offlineBrief = answerCivilQuestionOffline({
        question: trimmed,
        discipline: options.discipline ?? selectedDiscipline,
        codeFocus: options.code ?? codeFocus,
        interviewMode: shortInterviewMode,
      });
      setCurrentQuestion(trimmed);
      setCurrentBrief(offlineBrief);
      setCurrentAttachedPreview(imageToSend || undefined);
      setIsDefaultShowcase(false);
      setQuestionInput('');
      setFollowUpInput('');
      setLastFailedQuestion('');
      clearAttachment();

      const newRecord: SavedBriefRecord = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        question: trimmed,
        generatedAt: new Date().toISOString(),
        attachedImagePreview: imageToSend || undefined,
        brief: offlineBrief,
      };
      setSavedBriefs((prev) => [newRecord, ...prev].slice(0, 20));
      return;
    }

    setIsLoading(true);

    try {
      const payload = await postJsonApi<{
        brief?: EngineeringBrief;
        generatedAt?: string;
        error?: string;
      }>('/api/civil/ask', {
        question: trimmed,
        discipline: options.discipline ?? selectedDiscipline,
        codeFocus: options.code ?? codeFocus,
        imageDataUrl: imageToSend || undefined,
        interviewMode: shortInterviewMode,
        followUpContext: options.isFollowUp
          ? {
              previousQuestion: currentQuestion,
              previousTitle: currentBrief.title,
              previousSummary: currentBrief.summary,
            }
          : undefined,
      });

      if (!payload.brief) {
        throw new Error(payload.error || 'The server returned an empty brief.');
      }

      setCurrentQuestion(trimmed);
      setCurrentBrief(payload.brief);
      setCurrentAttachedPreview(imageToSend || undefined);
      setIsDefaultShowcase(false);
      setQuestionInput('');
      setFollowUpInput('');
      setLastFailedQuestion('');
      clearAttachment();

      const newRecord: SavedBriefRecord = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        question: trimmed,
        generatedAt: payload.generatedAt || new Date().toISOString(),
        attachedImagePreview: imageToSend || undefined,
        brief: payload.brief,
      };
      setSavedBriefs((prev) => [newRecord, ...prev].slice(0, 20));
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to reach the engineering server. Please try again.';
      setErrorMessage(msg);
      if (err instanceof ApiConnectionError || isNativeAndroidApp()) {
        setIsConnectionError(true);
        setLastFailedQuestion(trimmed);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveServerUrlAndRetry = async () => {
    setTestingServer(true);
    setServerStatusNote(null);
    const result = await testBackendHealth(serverUrlInput);
    setTestingServer(false);
    if (!result.ok) {
      setServerStatusNote(result.message);
      return;
    }
    const saved = setCustomApiBaseUrl(serverUrlInput);
    setServerUrlInput(saved);
    setServerStatusNote(result.message);
    setIsConnectionError(false);
    setErrorMessage(null);
    const retryQuery = lastFailedQuestion || questionInput;
    if (retryQuery.trim()) {
      void submitEngineeringQuestion({question: retryQuery});
    }
  };

  const handlePrimarySubmit = (e: FormEvent) => {
    e.preventDefault();
    void submitEngineeringQuestion({question: questionInput});
  };

  const handleFollowUpSubmit = (e: FormEvent) => {
    e.preventDefault();
    void submitEngineeringQuestion({
      question: followUpInput,
      isFollowUp: true,
      imageOverride: null,
    });
  };

  const handleFocusNewQuestion = () => {
    setActiveView('workbench');
    window.scrollTo({top: 0, behavior: 'smooth'});
    setTimeout(() => composerInputRef.current?.focus(), 120);
  };

  const handleSelectCodeEntry = (entry: IsCodeDirectoryEntry) => {
    const codeTag = `${entry.code}:${entry.year}`;
    setSelectedDiscipline(entry.discipline);
    setCodeFocus(codeTag);
    setQuestionInput(entry.sampleQuestion);
    void submitEngineeringQuestion({
      question: entry.sampleQuestion,
      discipline: entry.discipline,
      code: codeTag,
      imageOverride: null,
    });
  };

  const handleAnalyzePlate = (asset: PhotoPlateAsset) => {
    setSelectedDiscipline(asset.discipline);
    setCodeFocus(asset.primaryCodes[0] || '');
    setVisualTab('photo');
    void submitEngineeringQuestion({
      question: asset.sampleQuestion,
      discipline: asset.discipline,
      code: asset.primaryCodes[0] || '',
      imageOverride: null,
    });
  };

  const handleOpenSaved = (record: SavedBriefRecord) => {
    setCurrentQuestion(record.question);
    setCurrentBrief(record.brief);
    setCurrentAttachedPreview(record.attachedImagePreview);
    setIsDefaultShowcase(false);
    setActiveView('workbench');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleCopyAnswer = async () => {
    const textLines = [
      `${currentBrief.title} (${currentBrief.discipline})`,
      `Question: ${currentQuestion}`,
      '',
      `Summary:\n${currentBrief.summary}`,
      '',
      'Governing Indian Standard Codes:',
      ...currentBrief.isCodes.map(
        (c) => `- ${c.code} (${c.clauses}): ${c.keyProvision}`
      ),
      '',
      'Technical Procedure:',
      ...currentBrief.explanationSteps.map(
        (s, idx) => `${idx + 1}. ${s.heading} [${s.clauseRef}] — ${s.detail}`
      ),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(textLines);
      setCopiedAnswer(true);
      setTimeout(() => setCopiedAnswer(false), 1800);
    } catch {
      // Clipboard unavailable in restricted frame
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={() => setActiveView('workbench')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            IS-Draft Studio
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {(
              [
                {id: 'workbench', label: 'Workbench'},
                {
                  id: 'interview',
                  label:
                    interviewItems.length > 0
                      ? `Interview PDF (${interviewItems.length})`
                      : 'Interview PDF',
                },
                {id: 'codes', label: 'IS Codes'},
                {id: 'plates', label: 'Field Plates'},
                {
                  id: 'saved',
                  label:
                    savedBriefs.length > 0
                      ? `Saved Briefs (${savedBriefs.length})`
                      : 'Saved Briefs',
                },
              ] as Array<{id: ActiveView; label: string}>
            ).map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveView(item.id)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'text-blue-700'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[15px] h-0.5 bg-blue-700" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handleFocusNewQuestion}
              className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
            >
              New Question
            </button>
          </div>
        </div>

        {/* Compact Mobile Nav Strip (under 15% mobile sticky cap) */}
        <div className="flex items-center gap-4 overflow-x-auto border-t border-slate-100 px-5 py-2 text-xs font-medium md:hidden">
          {(
            [
              {id: 'workbench', label: 'Workbench'},
              {id: 'interview', label: `Interview PDF (${interviewItems.length})`},
              {id: 'codes', label: 'IS Codes'},
              {id: 'plates', label: 'Field Plates'},
              {id: 'saved', label: `Saved (${savedBriefs.length})`},
            ] as Array<{id: ActiveView; label: string}>
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveView(item.id)}
              className={`whitespace-nowrap shrink-0 ${
                activeView === item.id ? 'text-blue-700 font-semibold' : 'text-slate-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto max-w-[1440px] px-5 py-7 sm:px-8">
        {activeView === 'interview' && (
          <InterviewSheetView
            sheetTitle={interviewSheetTitle}
            onSheetTitleChange={setInterviewSheetTitle}
            items={interviewItems}
            onItemsChange={setInterviewItems}
          />
        )}

        {activeView === 'codes' && (
          <IsCodeDirectoryView onSelectCodeQuestion={handleSelectCodeEntry} />
        )}

        {activeView === 'plates' && (
          <FieldPlatesGallery onAnalyzePlate={handleAnalyzePlate} />
        )}

        {activeView === 'saved' && (
          <SavedBriefsView
            records={savedBriefs}
            onOpenRecord={handleOpenSaved}
            onDeleteRecord={(id) =>
              setSavedBriefs((prev) => prev.filter((item) => item.id !== id))
            }
            onClearAll={() => setSavedBriefs([])}
          />
        )}

        {activeView === 'workbench' && (
          <div className="space-y-8">
            {/* Engineering Question Composer */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-[28px] [text-wrap:balance]">
                    Civil Engineering IS-Code Reference &amp; CAD Workbench
                  </h1>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Ask any structural, concrete, geotechnical, steel, highway, or hydraulic
                    question to receive an Indian Standard grounded answer, custom CAD
                    diagram, and annotated site photography.
                  </p>
                </div>

                {/* Explicit Engine Mode Switch (Pre-Installed Offline IS-Code Library vs Live Gemini AI) */}
                <div className="flex flex-col items-start gap-1.5 lg:items-end shrink-0">
                  <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        setEngineMode('offline');
                        setErrorMessage(null);
                        setIsConnectionError(false);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                        engineMode === 'offline'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Cpu className="h-3.5 w-3.5 text-blue-700" />
                      <span>Offline IS-Code Library</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setEngineMode('online')}
                      className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                        engineMode === 'online'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Sparkles className="h-3.5 w-3.5 text-blue-700" />
                      <span>Live Gemini AI</span>
                    </button>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-slate-500">
                    <span>{IS_CODE_DIRECTORY.length} IS/IRC Codes</span>
                    <span aria-hidden="true">·</span>
                    <span>18 CAD Diagrams</span>
                    <span aria-hidden="true">·</span>
                    <span>12 Site Photos</span>
                  </div>
                </div>
              </div>

              {/* Discipline Segmented Selector */}
              <div className="mt-5 flex flex-wrap items-center gap-1.5">
                {DISCIPLINES.map((disc) => (
                  <button
                    key={disc}
                    type="button"
                    onClick={() => setSelectedDiscipline(disc)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      selectedDiscipline === disc
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                    }`}
                  >
                    {disc}
                  </button>
                ))}
                {codeFocus && (
                  <button
                    type="button"
                    onClick={() => setCodeFocus('')}
                    className="ml-auto inline-flex items-center gap-1.5 rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-mono font-medium text-blue-800 hover:bg-blue-100 whitespace-nowrap shrink-0"
                  >
                    <span>Focus: {codeFocus}</span>
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Query Form */}
              <form onSubmit={handlePrimarySubmit} className="mt-4 space-y-3">
                <div className="relative">
                  <textarea
                    ref={composerInputRef}
                    rows={2}
                    value={questionInput}
                    onChange={(e) => setQuestionInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                        e.preventDefault();
                        void submitEngineeringQuestion({question: questionInput});
                      }
                    }}
                    placeholder="Ask a civil engineering question (e.g., Design shear stirrup spacing for an RCC beam as per IS 456:2000, or explain the Concrete Slump Test per IS 1199)..."
                    className="w-full resize-none rounded-lg border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleImageAttach}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
                    >
                      <FileImage className="h-3.5 w-3.5 text-slate-500" />
                      <span>Attach Site Photo / Sketch</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveView('interview')}
                      className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 bg-blue-50/70 px-3 py-2 text-xs font-medium text-blue-800 hover:bg-blue-100/80 whitespace-nowrap shrink-0"
                    >
                      <FileUp className="h-3.5 w-3.5" />
                      <span>Upload Question PDF / Photos</span>
                    </button>

                    <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700 select-none">
                      <input
                        type="checkbox"
                        checked={shortInterviewMode}
                        onChange={(e) => setShortInterviewMode(e.target.checked)}
                        className="h-3.5 w-3.5 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                      />
                      <span className="whitespace-nowrap">Short Interview Answer</span>
                    </label>

                    {attachedImage && (
                      <div className="flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-700">
                        <img
                          src={attachedImage}
                          alt="Attached site reference"
                          className="h-6 w-6 rounded object-cover"
                        />
                        <span className="max-w-[160px] truncate font-mono">
                          {attachedFileName}
                        </span>
                        <button
                          type="button"
                          onClick={clearAttachment}
                          aria-label="Remove attachment"
                          className="text-slate-400 hover:text-slate-700"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-60 whitespace-nowrap shrink-0"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Drafting Brief...</span>
                      </>
                    ) : (
                      <>
                        <span>Generate IS-Code Brief</span>
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Quick Engineering Sample Prompts */}
              <div className="mt-5 border-t border-slate-100 pt-4">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">
                    Quick Engineering Prompts
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveView('codes')}
                    className="text-xs font-medium text-blue-700 hover:underline whitespace-nowrap shrink-0"
                  >
                    Browse {IS_CODE_DIRECTORY.length} IS Codes
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {QUICK_SAMPLE_QUESTIONS.map((sample) => (
                    <button
                      key={sample.code}
                      type="button"
                      disabled={isLoading}
                      onClick={() => {
                        setSelectedDiscipline(sample.discipline);
                        setCodeFocus(sample.code);
                        void submitEngineeringQuestion({
                          question: sample.question,
                          discipline: sample.discipline,
                          code: sample.code,
                          imageOverride: null,
                        });
                      }}
                      className="flex flex-col rounded-md border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-left transition-colors hover:border-blue-300 hover:bg-blue-50/40 disabled:opacity-50"
                    >
                      <span className="font-mono text-[11px] font-semibold text-blue-800">
                        {sample.code} · {sample.discipline}
                      </span>
                      <span className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-700">
                        {sample.question}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Explicit Error Banner (Never masked) */}
            {errorMessage && (
              <div
                role="alert"
                className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3.5 text-sm text-amber-950 space-y-3"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                    <div>
                      <p className="font-semibold">Request Error</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-amber-900">
                        {errorMessage}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setErrorMessage(null);
                      setIsConnectionError(false);
                    }}
                    className="text-amber-700 hover:text-amber-950"
                    aria-label="Dismiss error"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {isConnectionError && (
                  <div className="border-t border-amber-200 pt-3 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-blue-200 bg-white px-3 py-2.5">
                      <p className="text-xs text-slate-700">
                        Want an instant offline answer using the pre-installed BIS/IRC
                        codes, CAD diagrams, and site photos?
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setEngineMode('offline');
                          const q = lastFailedQuestion || questionInput;
                          if (q.trim()) {
                            void submitEngineeringQuestion({
                              question: q,
                              forceEngine: 'offline',
                            });
                          } else {
                            setErrorMessage(null);
                            setIsConnectionError(false);
                          }
                        }}
                        className="inline-flex items-center gap-1.5 rounded-md bg-blue-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0"
                      >
                        <Cpu className="h-3.5 w-3.5" />
                        <span>Use Offline IS-Code Library</span>
                      </button>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="published-server-url"
                        className="block text-xs font-semibold text-amber-950"
                      >
                        Or enter Published Server URL (for Live Gemini AI in APK)
                      </label>
                      <div className="flex flex-col gap-2 sm:flex-row">
                        <input
                          id="published-server-url"
                          type="url"
                          value={serverUrlInput}
                          onChange={(e) => setServerUrlInput(e.target.value)}
                          placeholder="https://your-published-app.a.run.app"
                          className="min-w-0 flex-1 rounded-md border border-amber-300 bg-white px-3 py-2 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                        />
                        <button
                          type="button"
                          disabled={testingServer || !serverUrlInput.trim()}
                          onClick={handleSaveServerUrlAndRetry}
                          className="inline-flex items-center justify-center gap-1.5 rounded-md bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-50 whitespace-nowrap shrink-0"
                        >
                          {testingServer ? (
                            <>
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                              <span>Checking...</span>
                            </>
                          ) : (
                            <span>Save &amp; Retry</span>
                          )}
                        </button>
                      </div>
                      {serverStatusNote && (
                        <p className="text-xs text-amber-900">{serverStatusNote}</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Loading Skeleton Overlay vs Active Brief Console */}
            {isLoading ? (
              <section className="rounded-xl border border-slate-200 bg-white p-10">
                <div className="mx-auto flex max-w-lg flex-col items-center text-center">
                  <Loader2 className="h-8 w-8 animate-spin text-blue-700" />
                  <h2 className="mt-4 text-lg font-semibold text-slate-900">
                    Preparing Indian Standard Technical Brief
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Verifying governing BIS / IRC clauses, calculating design limits,
                    drafting the vector CAD diagram, and mapping site photo inspection
                    callouts.
                  </p>
                </div>
              </section>
            ) : (
              /* Asymmetric Split Engineering Console */
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                {/* LEFT PRIMARY STAGE (7 cols): CAD Technical Diagram + Site Photo + Design Data Table */}
                <div className="space-y-8 lg:col-span-7">
                  {/* Unified Visual Studio Stage */}
                  <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                      <div className="flex items-center rounded-lg border border-slate-200 bg-slate-100 p-1">
                        <button
                          type="button"
                          onClick={() => setVisualTab('diagram')}
                          className={`rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                            visualTab === 'diagram'
                              ? 'bg-white text-slate-900 shadow-xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          CAD Technical Diagram
                        </button>
                        <button
                          type="button"
                          onClick={() => setVisualTab('photo')}
                          className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                            visualTab === 'photo'
                              ? 'bg-white text-slate-900 shadow-xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          <Camera className="h-3.5 w-3.5" />
                          <span>
                            Site Photography ({currentBrief.photoPlates.length})
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setVisualTab('split')}
                          className={`hidden sm:inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                            visualTab === 'split'
                              ? 'bg-white text-slate-900 shadow-xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          <Columns2 className="h-3.5 w-3.5" />
                          <span>Both Views</span>
                        </button>
                      </div>

                      <div className="text-xs text-slate-500">
                        <span>{currentBrief.discipline}</span>
                        {isDefaultShowcase && (
                          <>
                            <span className="mx-1.5" aria-hidden="true">
                              ·
                            </span>
                            <span>Reference Example</span>
                          </>
                        )}
                      </div>
                    </div>

                    {visualTab === 'diagram' && (
                      <CadDiagramViewer diagram={currentBrief.diagram} />
                    )}

                    {visualTab === 'photo' && (
                      <FieldPhotoViewer plates={currentBrief.photoPlates} />
                    )}

                    {visualTab === 'split' && (
                      <div className="space-y-8">
                        <CadDiagramViewer diagram={currentBrief.diagram} />
                        <div className="border-t border-slate-200 pt-6">
                          <FieldPhotoViewer plates={currentBrief.photoPlates} />
                        </div>
                      </div>
                    )}

                    {currentAttachedPreview && (
                      <div className="mt-5 flex items-center gap-4 border-t border-slate-200 pt-4">
                        <img
                          src={currentAttachedPreview}
                          alt="User uploaded site reference"
                          className="h-16 w-24 rounded-md border border-slate-200 object-cover"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-900">
                            User-Uploaded Site Reference Analyzed
                          </p>
                          <p className="mt-0.5 text-xs text-slate-600">
                            Visual observations from your attached image were incorporated
                            into the IS-code brief and technical diagram above.
                          </p>
                        </div>
                      </div>
                    )}
                  </section>

                  {/* Codal Design Values & Limits Table */}
                  {currentBrief.designTable &&
                    currentBrief.designTable.rows.length > 0 && (
                      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
                        <div className="mb-4 flex items-baseline justify-between gap-4">
                          <h2 className="text-lg font-semibold text-slate-900">
                            {currentBrief.designTable.caption}
                          </h2>
                          <span className="font-mono text-xs text-slate-500 whitespace-nowrap shrink-0">
                            SI Units
                          </span>
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse text-left text-sm">
                            <thead>
                              <tr className="border-y border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                                {currentBrief.designTable.headers.map(
                                  (header, idx) => (
                                    <th
                                      key={`${header}-${idx}`}
                                      className="px-3.5 py-2.5 whitespace-nowrap"
                                    >
                                      {header}
                                    </th>
                                  )
                                )}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {currentBrief.designTable.rows.map(
                                (row, rIdx) => (
                                  <tr
                                    key={rIdx}
                                    className="hover:bg-slate-50/70"
                                  >
                                    {row.map((cell, cIdx) => (
                                      <td
                                        key={cIdx}
                                        className={`px-3.5 py-2.5 align-top ${
                                          cIdx === 0
                                            ? 'font-medium text-slate-900'
                                            : 'font-mono text-xs tabular-nums text-slate-700'
                                        }`}
                                      >
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                )
                              )}
                            </tbody>
                          </table>
                        </div>
                      </section>
                    )}

                  {/* Site Execution & QA/QC Checkpoints */}
                  {currentBrief.siteCheckpoints.length > 0 && (
                    <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
                      <h2 className="text-lg font-semibold text-slate-900">
                        Site Execution &amp; QA/QC Checkpoints
                      </h2>
                      <div className="mt-4 divide-y divide-slate-100">
                        {currentBrief.siteCheckpoints.map((cp, idx) => (
                          <div
                            key={`${cp.item}-${idx}`}
                            className="flex flex-col gap-1.5 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-slate-900">
                                {String(idx + 1).padStart(2, '0')}. {cp.item}
                              </p>
                              <p className="mt-0.5 font-mono text-xs text-amber-800">
                                Tolerance / Limit: {cp.tolerance}
                              </p>
                            </div>
                            <span className="font-mono text-xs text-slate-500 whitespace-nowrap shrink-0">
                              {cp.standard}
                            </span>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </div>

                {/* RIGHT TECHNICAL BRIEF COLUMN (5 cols): Answer, IS Codes, Steps, Formulas & Follow-Up */}
                <div className="space-y-6 lg:col-span-5">
                  <article className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-6">
                    {/* Header & Actions */}
                    <div className="border-b border-slate-200 pb-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                        <div className="flex flex-wrap items-center gap-2">
                          <span>{currentBrief.discipline}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono">
                            {currentBrief.isCodes.length} IS Code
                            {currentBrief.isCodes.length === 1 ? '' : 's'}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              const newItem = briefToInterviewItem(
                                currentQuestion,
                                currentBrief
                              );
                              setInterviewItems((prev) => [...prev, newItem]);
                              setAddedToSheetFeedback(true);
                              setTimeout(
                                () => setAddedToSheetFeedback(false),
                                1800
                              );
                            }}
                            className="inline-flex items-center gap-1 rounded border border-blue-200 bg-blue-50 px-2 py-1 text-xs font-medium text-blue-800 hover:bg-blue-100 whitespace-nowrap shrink-0"
                          >
                            {addedToSheetFeedback ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-emerald-700" />
                                <span>Added to PDF</span>
                              </>
                            ) : (
                              <>
                                <FilePlus2 className="h-3.5 w-3.5" />
                                <span>Add to PDF Sheet</span>
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={handleCopyAnswer}
                            className="inline-flex items-center gap-1 rounded border border-slate-200 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0"
                          >
                            {copiedAnswer ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-emerald-700" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => window.print()}
                            className="inline-flex items-center gap-1 rounded border border-slate-200 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0"
                          >
                            <Printer className="h-3.5 w-3.5" />
                            <span>Print</span>
                          </button>
                        </div>
                      </div>

                      <h2 className="mt-2.5 text-xl font-semibold leading-snug text-slate-900 [text-wrap:balance]">
                        {currentBrief.title}
                      </h2>
                      <p className="mt-2 text-xs leading-relaxed text-slate-500">
                        Query: {currentQuestion}
                      </p>
                      <p className="mt-3.5 text-[15px] leading-relaxed text-slate-800">
                        {currentBrief.summary}
                      </p>
                    </div>

                    {/* Governing Indian Standard Codes */}
                    <div>
                      <div className="mb-3 flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-blue-700" />
                        <h3 className="text-sm font-semibold text-slate-900">
                          Governing Indian Standard (IS) Codes
                        </h3>
                      </div>
                      <div className="divide-y divide-slate-100">
                        {currentBrief.isCodes.map((codeItem, idx) => (
                          <div
                            key={`${codeItem.code}-${idx}`}
                            className="py-3 first:pt-0 last:pb-0"
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <span className="font-mono text-sm font-semibold text-blue-800">
                                {codeItem.code}
                              </span>
                              <span className="font-mono text-xs text-slate-500">
                                {codeItem.clauses}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs font-medium text-slate-800">
                              {codeItem.title}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-slate-600">
                              {codeItem.keyProvision}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Detailed Engineering Procedure / Analysis */}
                    <div className="border-t border-slate-200 pt-5">
                      <h3 className="text-sm font-semibold text-slate-900">
                        Detailed Technical Answer
                      </h3>
                      <ol className="mt-3.5 space-y-4">
                        {currentBrief.explanationSteps.map((step, idx) => (
                          <li key={`${step.heading}-${idx}`} className="space-y-1">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <h4 className="text-sm font-semibold text-slate-900">
                                {String(idx + 1).padStart(2, '0')}. {step.heading}
                              </h4>
                              <span className="font-mono text-[11px] text-blue-700">
                                {step.clauseRef}
                              </span>
                            </div>
                            <p className="text-sm leading-relaxed text-slate-600">
                              {step.detail}
                            </p>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Governing Equations & Design Formulas */}
                    {currentBrief.formulas.length > 0 && (
                      <div className="border-t border-slate-200 pt-5">
                        <h3 className="text-sm font-semibold text-slate-900">
                          Governing Equations &amp; Codal Checks
                        </h3>
                        <div className="mt-3 space-y-3">
                          {currentBrief.formulas.map((formula, idx) => (
                            <div
                              key={`${formula.label}-${idx}`}
                              className="rounded-lg border border-slate-200 bg-slate-50 p-3.5"
                            >
                              <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                                <span className="font-semibold text-slate-800">
                                  {formula.label}
                                </span>
                                <span className="font-mono text-slate-500">
                                  {formula.isReference}
                                </span>
                              </div>
                              <p className="mt-2 overflow-x-auto font-mono text-xs font-semibold text-blue-900">
                                {formula.expression}
                              </p>
                              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                                {formula.variables}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </article>

                  {/* Contextual Follow-Up Card */}
                  <section className="rounded-xl border border-slate-200 bg-white p-5">
                    <h3 className="text-sm font-semibold text-slate-900">
                      Ask a Follow-Up on This Topic
                    </h3>
                    <form
                      onSubmit={handleFollowUpSubmit}
                      className="mt-3 flex gap-2"
                    >
                      <input
                        type="text"
                        value={followUpInput}
                        onChange={(e) => setFollowUpInput(e.target.value)}
                        placeholder="e.g., Calculate with M30 concrete and Fe500 steel..."
                        className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-slate-50/50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
                      />
                      <button
                        type="submit"
                        disabled={isLoading || !followUpInput.trim()}
                        aria-label="Send follow-up question"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-50 whitespace-nowrap shrink-0"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>Ask</span>
                      </button>
                    </form>

                    {currentBrief.suggestedFollowUps.length > 0 && (
                      <div className="mt-4 space-y-2 border-t border-slate-100 pt-3.5">
                        <p className="text-xs font-medium text-slate-500">
                          Suggested Next Questions
                        </p>
                        {currentBrief.suggestedFollowUps.map((prompt, idx) => (
                          <button
                            key={idx}
                            type="button"
                            disabled={isLoading}
                            onClick={() =>
                              void submitEngineeringQuestion({
                                question: prompt,
                                isFollowUp: true,
                                imageOverride: null,
                              })
                            }
                            className="flex w-full items-start justify-between gap-2 rounded-md border border-slate-200 px-3 py-2 text-left text-xs leading-relaxed text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50/50 hover:text-slate-900 disabled:opacity-50"
                          >
                            <span>{prompt}</span>
                            <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-700" />
                          </button>
                        ))}
                      </div>
                    )}
                  </section>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="mt-14 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            IS-Draft Studio · Civil Engineering Reference Grounded in Bureau of Indian
            Standards (BIS) &amp; IRC Codes.
          </p>
          <p>
            Always verify final structural calculations against the latest published BIS
            amendments before construction execution.
          </p>
        </div>
      </footer>
    </div>
  );
}
