import { X, ExternalLink, Download, FileText } from 'lucide-react';
import { ImageItem } from '../types';

interface PreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  // Image preview mode
  imageItem?: ImageItem | null;
  // PDF preview mode
  pdfBlobUrl?: string | null;
  pdfFilename?: string;
  onDownload?: () => void;
}

export default function PreviewModal({
  isOpen,
  onClose,
  imageItem,
  pdfBlobUrl,
  pdfFilename,
  onDownload,
}: PreviewModalProps) {
  if (!isOpen) return null;

  const isImageMode = !!imageItem;
  const isPdfMode = !!pdfBlobUrl;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/70 backdrop-blur-xs transition-opacity animate-fade-in">
      <div className="relative flex flex-col w-full h-[85vh] max-w-5xl rounded-2xl bg-white shadow-2xl dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-zinc-900 bg-gray-50/50 dark:bg-zinc-900/10">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50 text-rose-500 dark:bg-rose-950/40 dark:text-rose-400 shrink-0">
              <FileText className="h-4.5 w-4.5" />
            </div>
            <h3 className="text-sm font-bold text-gray-800 dark:text-zinc-100 truncate">
              {isImageMode ? `Page Preview: ${imageItem.name}` : `PDF Compiled Preview: ${pdfFilename}.pdf`}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {isPdfMode && onDownload && (
              <>
                <a
                  href={pdfBlobUrl || undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open in New Tab
                </a>
                <button
                  onClick={onDownload}
                  id="preview-download-btn"
                  className="flex items-center gap-1.5 rounded-lg bg-rose-500 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-600 shadow-xs"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download File
                </button>
              </>
            )}

            <button
              onClick={onClose}
              id="preview-close-btn"
              className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-900 dark:text-zinc-500 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
              aria-label="Close preview modal"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 bg-gray-50 p-4 sm:p-6 dark:bg-zinc-900/40 flex items-center justify-center overflow-auto">
          {isImageMode && imageItem && (
            <div className="flex flex-col items-center justify-center max-w-full h-full">
              <div className="relative flex-1 flex items-center justify-center bg-transparent border border-dashed border-gray-200 dark:border-zinc-850 p-4 rounded-xl max-h-[60vh] max-w-full">
                <img
                  src={imageItem.src}
                  alt={imageItem.name}
                  referrerPolicy="no-referrer"
                  className={`max-h-full max-w-full object-contain rounded-lg shadow-md ${
                    {
                      0: 'rotate-0',
                      90: 'rotate-90',
                      180: 'rotate-180',
                      270: 'rotate-270',
                    }[imageItem.rotation as 0 | 90 | 180 | 270] || 'rotate-0'
                  }`}
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-xs font-semibold text-gray-500 dark:text-zinc-400">
                <span>Format: <span className="text-gray-800 dark:text-zinc-200 capitalize">{imageItem.type.split('/')[1]}</span></span>
                <span>•</span>
                <span>Original Size: <span className="text-gray-800 dark:text-zinc-200">{(imageItem.size / (1024 * 1024)).toFixed(2)} MB</span></span>
                <span>•</span>
                <span>Orientation: <span className="text-gray-800 dark:text-zinc-200">{imageItem.width >= imageItem.height ? 'Landscape' : 'Portrait'}</span></span>
                <span>•</span>
                <span>Active Rotation: <span className="text-gray-800 dark:text-zinc-200">{imageItem.rotation}°</span></span>
              </div>
            </div>
          )}

          {isPdfMode && pdfBlobUrl && (
            <div className="w-full h-full rounded-xl overflow-hidden border border-gray-200 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-950">
              <iframe
                src={`${pdfBlobUrl}#view=FitH`}
                title="Generated PDF Preview"
                className="w-full h-full border-none"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
