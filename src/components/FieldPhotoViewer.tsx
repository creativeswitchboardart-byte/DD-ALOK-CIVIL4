import {useEffect, useState} from 'react';
import {Camera, Eye, EyeOff, MapPin} from 'lucide-react';
import {PHOTO_PLATE_ASSETS} from '../data/civilCatalog';
import type {PhotoPlateSelection} from '../types/civil';

interface FieldPhotoViewerProps {
  plates: PhotoPlateSelection[];
}

export default function FieldPhotoViewer({plates}: FieldPhotoViewerProps) {
  const [activePlateIndex, setActivePlateIndex] = useState(0);
  const [selectedCalloutIndex, setSelectedCalloutIndex] = useState(0);
  const [showPins, setShowPins] = useState(true);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setActivePlateIndex(0);
    setSelectedCalloutIndex(0);
  }, [plates]);

  if (!plates || plates.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-slate-50 py-16 text-center">
        <Camera className="mb-2 h-6 w-6 text-slate-400" />
        <p className="text-sm font-medium text-slate-700">
          No field photograph mapped for this query.
        </p>
      </div>
    );
  }

  const currentSelection = plates[activePlateIndex] ?? plates[0];
  const asset = PHOTO_PLATE_ASSETS[currentSelection.plateId] ?? PHOTO_PLATE_ASSETS.rcc_rebar;
  const activeCallout =
    currentSelection.callouts[selectedCalloutIndex] ?? currentSelection.callouts[0];
  const imageBroken = failedImages[asset.id];

  return (
    <div className="space-y-4">
      {/* Header + Plate Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-slate-900">
            {asset.title}
          </h3>
          <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span>{asset.discipline}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{asset.primaryCodes.join(' / ')}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {plates.length > 1 && (
            <div className="flex items-center rounded-md border border-slate-200 bg-slate-100 p-0.5">
              {plates.map((plate, idx) => (
                <button
                  key={`${plate.plateId}-${idx}`}
                  type="button"
                  onClick={() => {
                    setActivePlateIndex(idx);
                    setSelectedCalloutIndex(0);
                  }}
                  className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    idx === activePlateIndex
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Plate {idx + 1}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowPins((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            {showPins ? (
              <>
                <EyeOff className="h-3.5 w-3.5" />
                <span>Hide Callouts</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" />
                <span>Show Callouts</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Annotated Field Photo Viewport */}
      <div className="relative overflow-hidden rounded-lg border border-slate-200 bg-slate-900">
        {!imageBroken ? (
          <img
            src={asset.src}
            alt={asset.title}
            referrerPolicy="no-referrer"
            onError={() =>
              setFailedImages((prev) => ({...prev, [asset.id]: true}))
            }
            className="aspect-video w-full object-cover"
          />
        ) : (
          <div className="flex aspect-video w-full flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 p-6 text-center text-slate-200">
            <Camera className="mb-2 h-8 w-8 text-slate-400" />
            <p className="text-sm font-semibold">{asset.title}</p>
            <p className="mt-1 max-w-md text-xs text-slate-400">
              {asset.caption}
            </p>
          </div>
        )}

        {/* Measured Bottom Scrim */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent px-4 pb-3 pt-10">
          <p className="text-xs leading-relaxed text-slate-100">
            {currentSelection.relevanceNote}
          </p>
        </div>

        {/* Interactive Numbered Technical Inspection Pins */}
        {showPins &&
          currentSelection.callouts.map((callout, idx) => {
            const x = Math.min(92, Math.max(8, callout.xPercent));
            const y = Math.min(82, Math.max(10, callout.yPercent));
            const isSelected = idx === selectedCalloutIndex;
            return (
              <button
                key={`${callout.title}-${idx}`}
                type="button"
                onClick={() => setSelectedCalloutIndex(idx)}
                style={{left: `${x}%`, top: `${y}%`}}
                aria-label={`Inspect callout ${idx + 1}: ${callout.title}`}
                className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full border-2 font-mono text-xs font-semibold shadow-md transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  isSelected
                    ? 'scale-110 border-white bg-blue-700 text-white ring-4 ring-blue-500/40'
                    : 'border-white bg-slate-900/90 text-white hover:scale-105 hover:bg-blue-700'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
      </div>

      {/* Selected Callout Detail + Full Inspection Index */}
      {currentSelection.callouts.length > 0 && (
        <div className="space-y-3 border-t border-slate-200 pt-4">
          {activeCallout && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-blue-700" />
                  <span className="text-sm font-semibold text-slate-900">
                    {selectedCalloutIndex + 1}. {activeCallout.title}
                  </span>
                </div>
                <span className="font-mono text-xs font-medium text-blue-800">
                  {activeCallout.isClause}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {activeCallout.detail}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {currentSelection.callouts.map((callout, idx) => {
              const isSelected = idx === selectedCalloutIndex;
              return (
                <button
                  key={`${callout.title}-list-${idx}`}
                  type="button"
                  onClick={() => setSelectedCalloutIndex(idx)}
                  className={`flex items-start gap-2.5 rounded-md border px-3 py-2 text-left transition-colors ${
                    isSelected
                      ? 'border-blue-300 bg-blue-50/70 text-slate-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold ${
                      isSelected
                        ? 'bg-blue-700 text-white'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-slate-900">
                      {callout.title}
                    </p>
                    <p className="font-mono text-[11px] text-slate-500">
                      {callout.isClause}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
