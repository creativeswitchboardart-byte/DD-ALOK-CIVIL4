import {useMemo, useState} from 'react';
import {
  Download,
  Grid,
  Maximize2,
  Minimize2,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type {EngineeringDiagram} from '../types/civil';

interface CadDiagramViewerProps {
  diagram: EngineeringDiagram;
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

function sanitizeClientSvg(raw: string): string {
  if (!raw || typeof window === 'undefined') return '';
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(raw, 'image/svg+xml');
    const svgEl = doc.querySelector('svg');
    if (!svgEl || doc.querySelector('parsererror')) {
      return '';
    }

    const walk = (node: Element) => {
      const children = Array.from(node.children);
      for (const child of children) {
        const tag = child.tagName.toLowerCase();
        if (!ALLOWED_SVG_TAGS.has(tag)) {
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

export default function CadDiagramViewer({diagram}: CadDiagramViewerProps) {
  const [zoom, setZoom] = useState(100);
  const [sheetMode, setSheetMode] = useState<'paper' | 'blueprint'>('paper');
  const [showGrid, setShowGrid] = useState(true);
  const [expanded, setExpanded] = useState(false);

  const safeSvg = useMemo(
    () => sanitizeClientSvg(diagram.svgMarkup),
    [diagram.svgMarkup]
  );

  const handleDownloadSvg = () => {
    if (!safeSvg) return;
    const blob = new Blob([safeSvg], {type: 'image/svg+xml;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const slug = diagram.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    link.href = url;
    link.download = `${slug || 'is-draft-diagram'}.svg`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const renderStage = (isFullscreen: boolean) => (
    <div
      className={`relative overflow-auto border border-slate-200 transition-colors ${
        isFullscreen ? 'h-[78vh] rounded-lg' : 'h-[430px] rounded-lg'
      } ${
        showGrid
          ? sheetMode === 'blueprint'
            ? 'cad-grid-blueprint'
            : 'cad-grid-paper'
          : sheetMode === 'blueprint'
            ? 'bg-[#0b1b36]'
            : 'bg-white'
      }`}
    >
      <div
        className={`flex min-h-full min-w-full items-center justify-center p-4 transition-transform duration-150 ${
          sheetMode === 'blueprint' ? 'cad-svg-blueprint' : ''
        }`}
      >
        {safeSvg ? (
          <div
            className="cad-svg-stage origin-center transition-transform duration-150"
            style={{
              width: `${zoom}%`,
              maxWidth: zoom > 100 ? 'none' : '860px',
            }}
            dangerouslySetInnerHTML={{__html: safeSvg}}
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 py-16 text-center text-slate-500">
            <p className="font-mono text-xs uppercase tracking-wider">
              Diagram Unavailable
            </p>
            <p className="max-w-sm text-sm">
              Re-submit the question to draft a fresh vector technical drawing.
            </p>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      {/* Header + CAD Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-slate-900">
            {diagram.title}
          </h3>
          <p className="mt-0.5 font-mono text-xs text-slate-500">
            {diagram.scaleNote}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Paper vs Blueprint Switch */}
          <div className="flex items-center rounded-md border border-slate-200 bg-slate-100 p-0.5">
            <button
              type="button"
              onClick={() => setSheetMode('paper')}
              className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                sheetMode === 'paper'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Drafting Sheet
            </button>
            <button
              type="button"
              onClick={() => setSheetMode('blueprint')}
              className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                sheetMode === 'blueprint'
                  ? 'bg-blue-700 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Blueprint
            </button>
          </div>

          {/* Grid Toggle */}
          <button
            type="button"
            onClick={() => setShowGrid((prev) => !prev)}
            aria-label="Toggle drafting grid"
            title="Toggle drafting grid"
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              showGrid
                ? 'border-blue-200 bg-blue-50 text-blue-800'
                : 'border-slate-200 bg-white text-slate-600 hover:text-slate-900'
            }`}
          >
            <Grid className="h-3.5 w-3.5" />
            <span>Grid</span>
          </button>

          {/* Zoom Controls */}
          <div className="flex items-center rounded-md border border-slate-200 bg-white">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(60, z - 20))}
              aria-label="Zoom out"
              className="px-2 py-1.5 text-slate-600 hover:text-slate-900 disabled:opacity-40"
              disabled={zoom <= 60}
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span className="border-x border-slate-200 px-2 font-mono text-xs tabular-nums text-slate-700">
              {zoom}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(200, z + 20))}
              aria-label="Zoom in"
              className="px-2 py-1.5 text-slate-600 hover:text-slate-900 disabled:opacity-40"
              disabled={zoom >= 200}
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(100)}
              aria-label="Reset zoom"
              title="Reset zoom"
              className="border-l border-slate-200 px-2 py-1.5 text-slate-600 hover:text-slate-900"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setExpanded(true)}
            aria-label="Expand diagram fullscreen"
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            <span>Expand</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadSvg}
            disabled={!safeSvg}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export SVG</span>
          </button>
        </div>
      </div>

      {/* Main CAD Drawing Stage */}
      {renderStage(false)}

      {/* Technical Symbol & Annotation Key */}
      {diagram.legend.length > 0 && (
        <div className="border-t border-slate-200 pt-4">
          <p className="mb-2.5 text-xs font-semibold text-slate-500">
            Drawing Legend &amp; Key Notation
          </p>
          <div className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {diagram.legend.map((entry, idx) => (
              <div
                key={`${entry.symbol}-${idx}`}
                className="flex items-baseline gap-3 text-sm"
              >
                <span className="min-w-[54px] shrink-0 font-mono text-xs font-semibold text-blue-700">
                  {entry.symbol}
                </span>
                <div className="min-w-0">
                  <span className="font-medium text-slate-900">
                    {entry.label}
                  </span>
                  <span className="mx-1.5 text-slate-400">·</span>
                  <span className="text-xs text-slate-600">
                    {entry.description}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Expanded Fullscreen Lightbox */}
      {expanded && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded technical diagram"
        >
          <div className="flex w-full max-w-6xl flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  {diagram.title}
                </h3>
                <p className="font-mono text-xs text-slate-500">
                  {diagram.scaleNote}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadSvg}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Export SVG</span>
                </button>
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  <Minimize2 className="h-3.5 w-3.5" />
                  <span>Close</span>
                </button>
              </div>
            </div>
            {renderStage(true)}
          </div>
        </div>
      )}
    </div>
  );
}
