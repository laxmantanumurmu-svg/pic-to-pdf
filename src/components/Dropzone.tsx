import React, { useState, useRef } from 'react';
import { UploadCloud, Image as ImageIcon, AlertCircle } from 'lucide-react';

interface DropzoneProps {
  onFilesSelected: (files: FileList | File[]) => void;
}

export default function Dropzone({ onFilesSelected }: DropzoneProps) {
  const [isDragActive, setIsDragActive] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const validateAndProcessFiles = (files: FileList | null) => {
    if (!files) return;
    setErrorMsg(null);

    const validFiles: File[] = [];
    const invalidTypes: string[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const validMimeTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (validMimeTypes.includes(file.type)) {
        validFiles.push(file);
      } else {
        invalidTypes.push(file.name);
      }
    }

    if (invalidTypes.length > 0) {
      setErrorMsg(`Unsupported file format(s): ${invalidTypes.slice(0, 3).join(', ')}${invalidTypes.length > 3 ? '...' : ''}. Please upload JPG, PNG, or WEBP.`);
    }

    if (validFiles.length > 0) {
      onFilesSelected(validFiles);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndProcessFiles(e.dataTransfer.files);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndProcessFiles(e.target.files);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full">
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={handleButtonClick}
        className={`relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-10 text-center transition-all duration-300 cursor-pointer ${
          isDragActive
            ? 'border-rose-500 bg-rose-50/40 dark:border-rose-400 dark:bg-rose-950/10 scale-[0.99]'
            : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50/50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700 dark:hover:bg-zinc-900/40'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
          onChange={handleFileChange}
          className="hidden"
          id="dropzone-file-input"
        />

        {/* Visual cues */}
        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-50 text-gray-500 shadow-sm dark:bg-zinc-900 dark:text-zinc-400">
          <UploadCloud className="h-8 w-8 text-rose-500 animate-bounce" />
          <div className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-lg bg-orange-100 text-orange-600 dark:bg-orange-950 dark:text-orange-400">
            <ImageIcon className="h-3 w-3" />
          </div>
        </div>

        <h3 className="mt-5 text-lg font-semibold text-gray-800 dark:text-zinc-200">
          Drag and drop your images here
        </h3>
        
        <p className="mt-2 text-sm text-gray-400 dark:text-zinc-500 max-w-sm">
          or <span className="font-semibold text-rose-500 dark:text-rose-400 hover:underline">browse files</span> from your computer
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-gray-400 dark:text-zinc-500">
          <span className="rounded-md bg-gray-100 px-2 py-1 dark:bg-zinc-900">JPG</span>
          <span className="rounded-md bg-gray-100 px-2 py-1 dark:bg-zinc-900">JPEG</span>
          <span className="rounded-md bg-gray-100 px-2 py-1 dark:bg-zinc-900">PNG</span>
          <span className="rounded-md bg-gray-100 px-2 py-1 dark:bg-zinc-900">WEBP</span>
          <span className="mx-1">•</span>
          <span>Unlimited Files</span>
        </div>
      </div>

      {/* Error Message */}
      {errorMsg && (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-100 bg-rose-50/50 p-4 text-sm text-rose-800 dark:border-rose-950/30 dark:bg-rose-950/10 dark:text-rose-400">
          <AlertCircle className="h-5 w-5 shrink-0 text-rose-500" />
          <div>
            <span className="font-semibold">Format Error:</span> {errorMsg}
          </div>
        </div>
      )}
    </div>
  );
}
