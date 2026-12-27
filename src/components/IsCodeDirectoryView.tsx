import {useMemo, useState} from 'react';
import {ArrowUpRight, Search} from 'lucide-react';
import {DISCIPLINES, IS_CODE_DIRECTORY} from '../data/civilCatalog';
import type {CivilDiscipline, IsCodeDirectoryEntry} from '../types/civil';

interface IsCodeDirectoryViewProps {
  onSelectCodeQuestion: (entry: IsCodeDirectoryEntry) => void;
}

export default function IsCodeDirectoryView({
  onSelectCodeQuestion,
}: IsCodeDirectoryViewProps) {
  const [search, setSearch] = useState('');
  const [discipline, setDiscipline] = useState<'All Disciplines' | CivilDiscipline>(
    'All Disciplines'
  );

  const filteredCodes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return IS_CODE_DIRECTORY.filter((entry) => {
      const matchesDiscipline =
        discipline === 'All Disciplines' || entry.discipline === discipline;
      const matchesSearch =
        !q ||
        entry.code.toLowerCase().includes(q) ||
        entry.title.toLowerCase().includes(q) ||
        entry.scope.toLowerCase().includes(q);
      return matchesDiscipline && matchesSearch;
    });
  }, [search, discipline]);

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
            Indian Standard (BIS &amp; IRC) Reference Directory
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Browse governing Bureau of Indian Standards and Indian Roads Congress codes
            across structural, concrete, geotechnical, steel, highway, and hydraulic
            engineering. Select any standard to open a tailored codal brief and CAD diagram.
          </p>
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by code (e.g. IS 456, IS 800, IRC:37)"
            className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      {/* Discipline Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5">
        {DISCIPLINES.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setDiscipline(item)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              discipline === item
                ? 'bg-slate-900 text-white'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Directory Grid */}
      {filteredCodes.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-white py-14 text-center">
          <p className="text-sm font-medium text-slate-700">
            No Indian Standard codes match &ldquo;{search}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setDiscipline('All Disciplines');
            }}
            className="mt-3 text-xs font-medium text-blue-700 hover:underline"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredCodes.map((entry) => (
            <article
              key={`${entry.code}-${entry.year}`}
              className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3 text-xs text-slate-500">
                  <span className="font-mono text-sm font-semibold text-blue-800 tabular-nums">
                    {entry.code}:{entry.year}
                  </span>
                  <span className="truncate">{entry.discipline}</span>
                </div>
                <h2 className="mt-2 text-base font-semibold leading-snug text-slate-900">
                  {entry.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {entry.scope}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
                <span className="text-xs text-slate-500">
                  Generate brief &amp; CAD detail
                </span>
                <button
                  type="button"
                  onClick={() => onSelectCodeQuestion(entry)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900 whitespace-nowrap shrink-0"
                >
                  <span>Ask with Code</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
