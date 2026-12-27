import {useState} from 'react';
import {ArrowUpRight, Camera} from 'lucide-react';
import {PHOTO_PLATE_ASSETS} from '../data/civilCatalog';
import type {PhotoPlateAsset} from '../types/civil';

interface FieldPlatesGalleryProps {
  onAnalyzePlate: (asset: PhotoPlateAsset) => void;
}

export default function FieldPlatesGallery({
  onAnalyzePlate,
}: FieldPlatesGalleryProps) {
  const [broken, setBroken] = useState<Record<string, boolean>>({});
  const plates = Object.values(PHOTO_PLATE_ASSETS);

  return (
    <section className="space-y-6">
      <div className="max-w-2xl border-b border-slate-200 pb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
          Civil Engineering Field Reference Plates
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Verified construction site and testing laboratory photographs mapped across
          six core civil engineering disciplines. Open any plate to inspect IS-code
          annotations and generate a matching technical diagram.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {plates.map((plate) => (
          <article
            key={plate.id}
            className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
              {!broken[plate.id] ? (
                <img
                  src={plate.src}
                  alt={plate.title}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setBroken((prev) => ({...prev, [plate.id]: true}))
                  }
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center text-slate-300">
                  <Camera className="mb-2 h-6 w-6 text-slate-400" />
                  <p className="text-xs font-medium">{plate.title}</p>
                </div>
              )}
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>{plate.discipline}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-slate-600">
                    {plate.primaryCodes.join(' / ')}
                  </span>
                </div>
                <h2 className="mt-2 text-base font-semibold text-slate-900">
                  {plate.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {plate.caption}
                </p>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-3.5">
                <button
                  type="button"
                  onClick={() => onAnalyzePlate(plate)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900 whitespace-nowrap shrink-0"
                >
                  <span>Inspect with IS Code Brief</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
