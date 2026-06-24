import { History, Calendar, HardDrive, Check, Trash2, ShieldCheck } from 'lucide-react';
import { HistoryItem } from '../types';

interface DownloadHistoryProps {
  history: HistoryItem[];
  onClearHistory: () => void;
  onRemoveItem: (id: string) => void;
}

export default function DownloadHistory({
  history,
  onClearHistory,
  onRemoveItem,
}: DownloadHistoryProps) {
  
  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-colors duration-200 dark:border-zinc-900 dark:bg-zinc-950">
      <div className="flex items-center justify-between border-b border-gray-100 pb-4 dark:border-zinc-900">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50 text-rose-500 dark:bg-rose-950/40 dark:text-rose-400">
            <History className="h-4.5 w-4.5" />
          </div>
          <h2 className="text-base font-bold text-gray-800 dark:text-zinc-100">
            Recent Conversion History
          </h2>
        </div>
        
        {history.length > 0 && (
          <button
            onClick={onClearHistory}
            id="clear-all-history-btn"
            className="text-xs font-semibold text-gray-400 hover:text-rose-500 dark:text-zinc-500 dark:hover:text-rose-400 transition-colors"
          >
            Clear Log
          </button>
        )}
      </div>

      <div className="mt-5">
        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-50 text-gray-400 dark:bg-zinc-900/30 dark:text-zinc-500">
              <ShieldCheck className="h-6 w-6 text-gray-400/80" />
            </div>
            <p className="mt-4 text-sm font-semibold text-gray-500 dark:text-zinc-400">
              No recent conversions found
            </p>
            <p className="mt-1 text-xs text-gray-400 dark:text-zinc-500 max-w-xs">
              Once you convert images, your activity log will appear here locally.
            </p>
          </div>
        ) : (
          <div className="max-h-[280px] overflow-y-auto pr-1 space-y-3 scrollbar-thin scrollbar-thumb-gray-200">
            {history.map((item) => (
              <div
                key={item.id}
                className="group flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50/40 p-3.5 transition-all hover:bg-gray-50 dark:border-zinc-900 dark:bg-zinc-900/10 dark:hover:bg-zinc-900/30"
              >
                <div className="flex flex-col gap-1 min-w-0 pr-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                    <span className="truncate text-xs font-bold text-gray-700 dark:text-zinc-300" title={`${item.filename}.pdf`}>
                      {item.filename}.pdf
                    </span>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-gray-400 dark:text-zinc-500 font-medium pl-5">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDate(item.timestamp)}
                    </span>
                    <span className="flex items-center gap-1">
                      <HardDrive className="h-3 w-3" />
                      {item.imageCount} {item.imageCount === 1 ? 'Page' : 'Pages'} ({item.fileSize})
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onRemoveItem(item.id)}
                  id={`remove-history-btn-${item.id}`}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-rose-50 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all dark:text-zinc-500 dark:hover:bg-rose-950/20"
                  title="Delete from log"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
