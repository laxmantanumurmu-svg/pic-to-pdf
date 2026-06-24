import { useState, DragEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCw, Trash2, GripHorizontal, Eye } from 'lucide-react';
import { ImageItem } from '../types';
import { formatBytes } from '../utils/pdfGenerator';

interface ImageGridProps {
  images: ImageItem[];
  onRemove: (id: string) => void;
  onRotate: (id: string) => void;
  onReorder: (draggedIndex: number, targetIndex: number) => void;
  onPreview: (image: ImageItem) => void;
}

export default function ImageGrid({
  images,
  onRemove,
  onRotate,
  onReorder,
  onPreview,
}: ImageGridProps) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleDragStart = (e: DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    // Firefox requires some data to be set
    e.dataTransfer.setData('text/plain', index.toString());
  };

  const handleDragOver = (e: DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;
    onReorder(draggedIndex, index);
    setDraggedIndex(index);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-800 dark:text-zinc-100 flex items-center gap-2">
          <span>Uploaded Pages</span>
          <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-500 dark:bg-rose-950/40 dark:text-rose-400">
            {images.length} {images.length === 1 ? 'Page' : 'Pages'}
          </span>
        </h2>
        <span className="text-xs text-gray-400 dark:text-zinc-500 hidden sm:inline">
          💡 Drag & drop pages to rearrange.
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        <AnimatePresence mode="popLayout">
          {images.map((item, index) => {
            const isDraggingThis = draggedIndex === index;
            // Handle visual rotation
            const rotationClass = {
              0: 'rotate-0',
              90: 'rotate-90',
              180: 'rotate-180',
              270: 'rotate-270',
            }[item.rotation as 0 | 90 | 180 | 270] || 'rotate-0';

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{
                  opacity: isDraggingThis ? 0.4 : 1,
                  scale: isDraggingThis ? 1.05 : 1,
                  zIndex: isDraggingThis ? 30 : 1,
                }}
                exit={{ opacity: 0, scale: 0.8, y: 20 }}
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 30,
                  opacity: { duration: 0.15 },
                }}
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragEnd={handleDragEnd}
                className={`group relative flex flex-col overflow-hidden rounded-xl border bg-white p-3 shadow-sm select-none transition-colors duration-200 dark:bg-zinc-950 ${
                  isDraggingThis
                    ? 'border-rose-500 shadow-md ring-2 ring-rose-500/10'
                    : 'border-gray-200 hover:border-gray-300 dark:border-zinc-900 dark:hover:border-zinc-800'
                }`}
              >
                {/* Drag Handle Overlay on hover */}
                <div className="absolute top-2 left-2 z-10 flex h-6 w-6 items-center justify-center rounded-lg bg-white/90 text-gray-500 opacity-80 hover:opacity-100 shadow-sm backdrop-blur-sm transition-all dark:bg-zinc-900/90 dark:text-zinc-400">
                  <GripHorizontal className="h-3.5 w-3.5 cursor-grab active:cursor-grabbing" />
                </div>

                {/* Page Number Badge */}
                <div className="absolute top-2 right-2 z-10 flex h-6 px-2 items-center justify-center rounded-lg bg-gray-900/90 text-[10px] font-bold text-white shadow-sm backdrop-blur-sm dark:bg-zinc-950/90">
                  Page {index + 1}
                </div>

                {/* Image Frame */}
                <div className="relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-lg bg-gray-50 p-2 dark:bg-zinc-900/40">
                  <img
                    src={item.src}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className={`max-h-full max-w-full object-contain transition-transform duration-200 ease-out pointer-events-none shadow-xs ${rotationClass}`}
                  />
                  
                  {/* Actions overlay */}
                  <div className="absolute inset-0 flex items-center justify-center gap-2 bg-gray-950/0 opacity-0 group-hover:bg-gray-950/40 group-hover:opacity-100 transition-all duration-200 rounded-lg">
                    <button
                      onClick={() => onPreview(item)}
                      title="Preview page"
                      id={`preview-btn-${item.id}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-gray-700 hover:bg-gray-100 shadow-sm transition-transform active:scale-95 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                    >
                      <Eye className="h-4.5 w-4.5" />
                    </button>
                    <button
                      onClick={() => onRotate(item.id)}
                      title="Rotate 90° clockwise"
                      id={`rotate-btn-${item.id}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-gray-700 hover:bg-gray-100 shadow-sm transition-transform active:scale-95 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                    >
                      <RotateCw className="h-4.5 w-4.5" />
                    </button>
                    <button
                      onClick={() => onRemove(item.id)}
                      title="Remove page"
                      id={`remove-btn-${item.id}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-500 text-white hover:bg-rose-600 shadow-sm transition-transform active:scale-95"
                    >
                      <Trash2 className="h-4.5 w-4.5" />
                    </button>
                  </div>
                </div>

                {/* File Details */}
                <div className="mt-3 flex flex-col">
                  <span className="truncate text-xs font-semibold text-gray-700 dark:text-zinc-300" title={item.name}>
                    {item.name}
                  </span>
                  <div className="mt-1 flex items-center justify-between text-[10px] text-gray-400 dark:text-zinc-500 font-medium">
                    <span>{formatBytes(item.size)}</span>
                    <span className="capitalize">{item.type.split('/')[1]}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
