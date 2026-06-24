import React from 'react';
import { Settings, FileText, Layout, Crop, Sparkles, RefreshCw, ChevronRight } from 'lucide-react';
import { PdfSettings, PageSize, PageOrientation, PageMargin, ImageQuality, ImageItem } from '../types';
import { formatBytes } from '../utils/pdfGenerator';

interface PdfOptionsProps {
  settings: PdfSettings;
  images: ImageItem[];
  onSettingsChange: (settings: PdfSettings) => void;
  onConvert: () => void;
  onReset: () => void;
  isProcessing: boolean;
}

export default function PdfOptions({
  settings,
  images,
  onSettingsChange,
  onConvert,
  onReset,
  isProcessing,
}: PdfOptionsProps) {
  const updateSetting = (key: keyof PdfSettings, value: string) => {
    onSettingsChange({
      ...settings,
      [key]: value,
    });
  };

  // Estimate PDF size based on quality selection
  const calculateEstimatedSize = () => {
    let totalOriginalSize = images.reduce((acc, img) => acc + img.size, 0);
    
    // PDF format overhead + compressed image sizes
    let qualityRatio = 0.9; // high
    if (settings.quality === 'medium') qualityRatio = 0.55;
    if (settings.quality === 'low') qualityRatio = 0.25;

    // Estimate: Canvas compression + PDF wrapper overhead
    return totalOriginalSize * qualityRatio;
  };

  const handleFilenameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    // Strip trailing .pdf if user tries to type it
    if (value.toLowerCase().endsWith('.pdf')) {
      value = value.substring(0, value.length - 4);
    }
    updateSetting('filename', value);
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-colors duration-200 dark:border-zinc-900 dark:bg-zinc-950">
      <div className="flex items-center gap-2 border-b border-gray-100 pb-4 dark:border-zinc-900">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50 text-rose-500 dark:bg-rose-950/40 dark:text-rose-400">
          <Settings className="h-4.5 w-4.5" />
        </div>
        <h2 className="text-base font-bold text-gray-800 dark:text-zinc-100">
          PDF Settings & Layout
        </h2>
      </div>

      <div className="mt-5 space-y-6">
        {/* Filename Input */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-zinc-500">
            Output File Name
          </label>
          <div className="mt-2 flex rounded-xl border border-gray-200 shadow-xs focus-within:border-rose-500 focus-within:ring-2 focus-within:ring-rose-500/10 dark:border-zinc-800 dark:focus-within:border-rose-500">
            <input
              type="text"
              value={settings.filename}
              onChange={handleFilenameChange}
              placeholder="my-converted-images"
              className="w-full bg-transparent px-3.5 py-2.5 text-sm text-gray-800 focus:outline-hidden dark:text-zinc-200"
              id="filename-input-field"
            />
            <span className="flex items-center bg-gray-50 px-3.5 text-xs font-semibold text-gray-400 dark:bg-zinc-900 dark:text-zinc-500 rounded-r-xl border-l border-gray-200 dark:border-zinc-800">
              .pdf
            </span>
          </div>
        </div>

        {/* Page Size Selection */}
        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-zinc-500">
            <FileText className="h-3.5 w-3.5 text-gray-400" />
            Page Size Option
          </label>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            {(['a4', 'letter', 'legal', 'fit'] as PageSize[]).map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => updateSetting('pageSize', size)}
                id={`size-btn-${size}`}
                className={`rounded-xl border py-2.5 text-xs font-semibold uppercase tracking-wider transition-all ${
                  settings.pageSize === size
                    ? 'border-rose-500 bg-rose-50/50 text-rose-500 dark:border-rose-500/80 dark:bg-rose-950/20 dark:text-rose-400'
                    : 'border-gray-200 hover:bg-gray-50 text-gray-600 dark:border-zinc-800 dark:hover:bg-zinc-900 dark:text-zinc-400'
                }`}
              >
                {size === 'fit' ? 'Auto-fit (Img size)' : size}
              </button>
            ))}
          </div>
        </div>

        {/* Orientation Selection */}
        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-zinc-500">
            <Layout className="h-3.5 w-3.5 text-gray-400" />
            Page Orientation
          </label>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {(['portrait', 'landscape', 'auto'] as PageOrientation[]).map((orient) => (
              <button
                key={orient}
                type="button"
                onClick={() => updateSetting('orientation', orient)}
                id={`orient-btn-${orient}`}
                className={`rounded-xl border py-2.5 text-xs font-semibold capitalize transition-all ${
                  settings.orientation === orient
                    ? 'border-rose-500 bg-rose-50/50 text-rose-500 dark:border-rose-500/80 dark:bg-rose-950/20 dark:text-rose-400'
                    : 'border-gray-200 hover:bg-gray-50 text-gray-600 dark:border-zinc-800 dark:hover:bg-zinc-900 dark:text-zinc-400'
                }`}
              >
                {orient}
              </button>
            ))}
          </div>
        </div>

        {/* Margin Selection */}
        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-zinc-500">
            <Crop className="h-3.5 w-3.5 text-gray-400" />
            Page Margins
          </label>
          <div className="mt-2.5 grid grid-cols-4 gap-2">
            {(['none', 'small', 'medium', 'large'] as PageMargin[]).map((margin) => (
              <button
                key={margin}
                type="button"
                onClick={() => updateSetting('margin', margin)}
                id={`margin-btn-${margin}`}
                className={`rounded-xl border py-2.5 text-xs font-semibold capitalize transition-all ${
                  settings.margin === margin
                    ? 'border-rose-500 bg-rose-50/50 text-rose-500 dark:border-rose-500/80 dark:bg-rose-950/20 dark:text-rose-400'
                    : 'border-gray-200 hover:bg-gray-50 text-gray-600 dark:border-zinc-800 dark:hover:bg-zinc-900 dark:text-zinc-400'
                }`}
              >
                {margin}
              </button>
            ))}
          </div>
        </div>

        {/* Image Quality Selection */}
        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-zinc-500">
            <Sparkles className="h-3.5 w-3.5 text-gray-400" />
            Image Compression Quality
          </label>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {(['high', 'medium', 'low'] as ImageQuality[]).map((quality) => (
              <button
                key={quality}
                type="button"
                onClick={() => updateSetting('quality', quality)}
                id={`quality-btn-${quality}`}
                className={`rounded-xl border py-2.5 text-xs font-semibold capitalize transition-all ${
                  settings.quality === quality
                    ? 'border-rose-500 bg-rose-50/50 text-rose-500 dark:border-rose-500/80 dark:bg-rose-950/20 dark:text-rose-400'
                    : 'border-gray-200 hover:bg-gray-50 text-gray-600 dark:border-zinc-800 dark:hover:bg-zinc-900 dark:text-zinc-400'
                }`}
              >
                {quality === 'high' ? 'High (Clear)' : quality === 'medium' ? 'Medium' : 'Low (Small)'}
              </button>
            ))}
          </div>
        </div>

        {/* Live File Summary */}
        <div className="rounded-xl bg-gray-50 p-4 transition-colors dark:bg-zinc-900/40">
          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-zinc-500">
            Estimated PDF Summary
          </h4>
          <div className="mt-3 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-medium">
              <span className="text-gray-500 dark:text-zinc-400">Total Images Selected:</span>
              <span className="font-bold text-gray-800 dark:text-zinc-100">{images.length}</span>
            </div>
            <div className="flex items-center justify-between text-xs font-medium">
              <span className="text-gray-500 dark:text-zinc-400">Estimated Output Size:</span>
              <span className="font-bold text-rose-500 dark:text-rose-400">
                {formatBytes(calculateEstimatedSize())}
              </span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-100 dark:bg-zinc-900"></div>

        {/* Action Buttons */}
        <div className="space-y-2.5">
          <button
            onClick={onConvert}
            disabled={images.length === 0 || isProcessing}
            id="pdf-convert-btn"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-orange-500 py-3.5 text-sm font-bold text-white shadow-md shadow-rose-500/10 hover:from-rose-600 hover:to-orange-600 disabled:from-gray-100 disabled:to-gray-100 disabled:text-gray-400 disabled:shadow-none dark:disabled:from-zinc-900 dark:disabled:to-zinc-900 dark:disabled:text-zinc-600 transition-all active:scale-[0.98]"
          >
            {isProcessing ? 'Generating PDF...' : 'Generate and Download PDF'}
            {!isProcessing && <ChevronRight className="h-4 w-4" />}
          </button>

          <button
            onClick={onReset}
            disabled={images.length === 0 || isProcessing}
            id="pdf-reset-btn"
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50 disabled:bg-transparent disabled:opacity-40 dark:border-zinc-800 dark:bg-transparent dark:text-zinc-400 dark:hover:bg-zinc-900/60 transition-colors"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Reset All Files
          </button>
        </div>
      </div>
    </div>
  );
}
