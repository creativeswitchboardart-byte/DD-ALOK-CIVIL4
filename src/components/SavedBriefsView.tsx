import {ArrowUpRight, Clock, Trash2} from 'lucide-react';
import type {SavedBriefRecord} from '../types/civil';

interface SavedBriefsViewProps {
  records: SavedBriefRecord[];
  onOpenRecord: (record: SavedBriefRecord) => void;
  onDeleteRecord: (id: string) => void;
  onClearAll: () => void;
}

export default function SavedBriefsView({
  records,
  onOpenRecord,
  onDeleteRecord,
  onClearAll,
}: SavedBriefsViewProps) {
  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
            Saved Engineering Briefs
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Locally stored civil engineering answers, Indian Standard code citations,
            and drafted CAD diagrams from this browser session.
          </p>
        </div>

        {records.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Clear History</span>
          </button>
        )}
      </div>

      {records.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-white py-16 text-center">
          <Clock className="mx-auto mb-2.5 h-6 w-6 text-slate-400" />
          <p className="text-sm font-medium text-slate-800">
            No saved briefs yet.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Ask any civil engineering question in the Workbench to archive its IS-code
            answer and CAD diagram here.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
          {records.map((record) => {
            const codes = record.brief.isCodes
              .slice(0, 3)
              .map((c) => c.code)
              .join(' · ');
            const dateLabel = new Date(record.generatedAt).toLocaleString(
              undefined,
              {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              }
            );
            return (
              <div
                key={record.id}
                className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span>{record.brief.discipline}</span>
                    {codes && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-blue-800">{codes}</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{dateLabel}</span>
                  </div>
                  <h2 className="text-base font-semibold text-slate-900">
                    {record.brief.title}
                  </h2>
                  <p className="text-sm text-slate-600 line-clamp-2">
                    {record.question}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onOpenRecord(record)}
                    className="inline-flex items-center gap-1 rounded-md bg-slate-900 px-3 py-2 text-xs font-medium text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
                  >
                    <span>Open Brief</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteRecord(record.id)}
                    aria-label={`Delete ${record.brief.title}`}
                    className="rounded-md border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
