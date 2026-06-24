import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Loader2, Download, AlertCircle, Sparkles, CheckCircle2, Info, Lock } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Dropzone from './components/Dropzone';
import ImageGrid from './components/ImageGrid';
import PdfOptions from './components/PdfOptions';
import DownloadHistory from './components/DownloadHistory';
import FaqSection from './components/FaqSection';
import PreviewModal from './components/PreviewModal';
import AdminPanel from './components/AdminPanel';
import BlogSection from './components/BlogSection';
import ContactNewsletter from './components/ContactNewsletter';
import { ImageItem, PdfSettings, HistoryItem, ConversionProgress, CmsConfig, BlogPost, ContactMessage } from './types';
import { generatePdf, formatBytes } from './utils/pdfGenerator';
import { getCmsConfig, saveCmsConfig, COLOR_THEMES } from './utils/cmsStore';

export default function App() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [settings, setSettings] = useState<PdfSettings>({
    pageSize: 'a4',
    orientation: 'portrait',
    margin: 'none',
    quality: 'high',
    filename: 'my-converted-images',
  });

  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [progress, setProgress] = useState<ConversionProgress>({
    status: 'idle',
    percentage: 0,
    message: '',
  });

  // CMS configuration state
  const [cmsConfig, setCmsConfig] = useState<CmsConfig>(() => getCmsConfig());
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);

  // Modal / Preview states
  const [previewingImage, setPreviewingImage] = useState<ImageItem | null>(null);
  const [previewingPdfUrl, setPreviewingPdfUrl] = useState<string | null>(null);
  const [activePdfBlob, setActivePdfBlob] = useState<Blob | null>(null);

  // Toast notifications state
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  const converterRef = useRef<HTMLDivElement>(null);

  // Update SEO Page Title and Description based on CMS general settings
  useEffect(() => {
    document.title = cmsConfig.general.seoTitle || 'PicToPDF - Image to PDF Converter';
    
    // Update or create meta description tag
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', cmsConfig.general.seoDescription);

    // Update or create meta keywords tag
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', cmsConfig.general.seoKeywords);
  }, [cmsConfig.general]);

  // Sync Dark/Light Mode with HTML Document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Load Conversion History on Startup
  useEffect(() => {
    const savedHistory = localStorage.getItem('pic_to_pdf_history');
    if (savedHistory) {
      const trimmed = savedHistory.trim();
      if (trimmed.startsWith('[')) {
        try {
          setHistory(JSON.parse(trimmed));
        } catch (e) {
          console.error('Failed to parse conversion history from Local Storage', e);
        }
      } else {
        console.warn('Invalid conversion history format in Local Storage, resetting.');
        localStorage.removeItem('pic_to_pdf_history');
      }
    }
  }, []);

  // Handle Toast Autosmismiss
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    setToast({ message, type });
  };

  const handleScrollToConverter = () => {
    converterRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Pre-process images to load dimensions and set up state
  const handleFilesSelected = async (files: FileList | File[]) => {
    const loadedImages: ImageItem[] = [];
    const fileArray = Array.from(files);

    showToast(`Loading ${fileArray.length} images...`, 'info');

    for (let i = 0; i < fileArray.length; i++) {
      const file = fileArray[i];
      const src = URL.createObjectURL(file);

      // Extract image natural dimensions
      const dimensions = await new Promise<{ width: number; height: number }>((resolve) => {
        const img = new Image();
        img.src = src;
        img.onload = () => {
          resolve({ width: img.naturalWidth, height: img.naturalHeight });
        };
        img.onerror = () => {
          resolve({ width: 0, height: 0 });
        };
      });

      loadedImages.push({
        id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
        name: file.name,
        src,
        file,
        width: dimensions.width,
        height: dimensions.height,
        size: file.size,
        type: file.type,
        rotation: 0,
      });
    }

    setImages((prev) => [...prev, ...loadedImages]);
    showToast(`Successfully added ${files.length} images!`, 'success');
  };

  const handleRemoveImage = (id: string) => {
    const target = images.find((img) => img.id === id);
    if (target) {
      URL.revokeObjectURL(target.src);
    }
    setImages((prev) => prev.filter((img) => img.id !== id));
    showToast('Page removed from layout.', 'info');
  };

  const handleRotateImage = (id: string) => {
    setImages((prev) =>
      prev.map((img) =>
        img.id === id ? { ...img, rotation: (img.rotation + 90) % 360 } : img
      )
    );
  };

  const handleReorder = (draggedIndex: number, targetIndex: number) => {
    const updated = [...images];
    const [moved] = updated.splice(draggedIndex, 1);
    updated.splice(targetIndex, 0, moved);
    setImages(updated);
  };

  const handleResetAll = () => {
    images.forEach((img) => URL.revokeObjectURL(img.src));
    setImages([]);
    setProgress({ status: 'idle', percentage: 0, message: '' });
    if (previewingPdfUrl) {
      URL.revokeObjectURL(previewingPdfUrl);
      setPreviewingPdfUrl(null);
    }
    setActivePdfBlob(null);
    showToast('Workspace cleared successfully.', 'info');
  };

  const handleConvertPdf = async () => {
    if (images.length === 0) return;
    setIsProcessing(true);
    setProgress({ status: 'processing', percentage: 0, message: 'Initializing PDF document...' });

    try {
      const pdfBlob = await generatePdf(images, settings, (percentage, message) => {
        setProgress({ status: 'processing', percentage, message });
      });

      setActivePdfBlob(pdfBlob);
      const blobUrl = URL.createObjectURL(pdfBlob);
      setPreviewingPdfUrl(blobUrl);

      // Save metadata to conversion log
      const newHistoryItem: HistoryItem = {
        id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
        filename: settings.filename || 'converted-images',
        timestamp: Date.now(),
        imageCount: images.length,
        fileSize: formatBytes(pdfBlob.size),
      };

      const updatedHistory = [newHistoryItem, ...history];
      setHistory(updatedHistory);
      localStorage.setItem('pic_to_pdf_history', JSON.stringify(updatedHistory));

      setProgress({ status: 'success', percentage: 100, message: 'PDF document ready!' });
      showToast('PDF compiled successfully!', 'success');
    } catch (err: any) {
      console.error(err);
      setProgress({ status: 'error', percentage: 0, message: err?.message || 'Failed to generate PDF file.' });
      showToast(err?.message || 'Error occurred during PDF compile.', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const triggerDownload = () => {
    if (!activePdfBlob) return;
    const downloadName = `${settings.filename || 'converted-images'}.pdf`;
    const tempUrl = URL.createObjectURL(activePdfBlob);
    const link = document.createElement('a');
    link.href = tempUrl;
    link.download = downloadName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(tempUrl);
    showToast('Download started.', 'success');
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem('pic_to_pdf_history');
    showToast('History log cleared.', 'info');
  };

  const handleRemoveHistoryItem = (id: string) => {
    const updated = history.filter((item) => item.id !== id);
    setHistory(updated);
    localStorage.setItem('pic_to_pdf_history', JSON.stringify(updated));
    showToast('Item removed from log.', 'info');
  };

  // --- CMS Configurations Handlers ---
  const handleUpdateCmsConfig = (newConfig: CmsConfig) => {
    saveCmsConfig(newConfig);
    setCmsConfig(newConfig);
  };

  const handleIncrementBlogViews = (postId: string) => {
    const updatedBlogs = cmsConfig.blogs.map((b) =>
      b.id === postId ? { ...b, views: b.views + 1 } : b
    );
    handleUpdateCmsConfig({ ...cmsConfig, blogs: updatedBlogs });
  };

  const handleAddIncomingMessage = (msg: { name: string; email: string; subject: string; message: string }) => {
    const newMsg: ContactMessage = {
      id: `msg-${Date.now()}`,
      name: msg.name,
      email: msg.email,
      subject: msg.subject,
      message: msg.message,
      timestamp: Date.now(),
      read: false,
    };
    handleUpdateCmsConfig({
      ...cmsConfig,
      messages: [newMsg, ...cmsConfig.messages],
    });
    showToast('Inquiry received. Appended directly to CMS Inbox!', 'success');
  };

  const handleAddNewsletterSubscriber = (email: string) => {
    if (cmsConfig.subscribers.includes(email)) {
      showToast('You are already subscribed to our newsletter!', 'info');
      return;
    }
    handleUpdateCmsConfig({
      ...cmsConfig,
      subscribers: [email, ...cmsConfig.subscribers],
    });
    showToast('Subscribed! Added to local CMS subscriber file.', 'success');
  };

  // Load color configuration class strings based on theme setting
  const themeAccent = COLOR_THEMES[cmsConfig.general.primaryColor] || COLOR_THEMES.rose;
  const primaryBgClass = `bg-${themeAccent.primary}`;
  const primaryBgHoverClass = `hover:bg-${themeAccent.primaryHover}`;
  const primaryTextClass = `text-${themeAccent.primary}`;
  const bgLightClass = themeAccent.bgLight;

  return (
    <div className="min-h-screen bg-gray-50/20 text-gray-800 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100 flex flex-col font-sans">
      
      {/* Top Floating Mini Admin Bar */}
      <div className="w-full bg-gray-900 px-4 py-2 flex items-center justify-between text-[11px] text-gray-300 select-none dark:bg-zinc-950 border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>SaaS CMS Live Dashboard Configurator Active</span>
        </div>
        <button
          onClick={() => setIsAdminOpen(true)}
          id="trigger-admin-panel-btn"
          className="flex items-center gap-1 bg-white/10 hover:bg-white/20 text-white rounded-md px-2.5 py-1 transition-all font-bold"
        >
          <Lock className="h-3 w-3 text-rose-400" />
          🔐 Admin CMS Portal (Default Pass: admin123)
        </button>
      </div>

      <Navbar
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode(!darkMode)}
        onNavigateToConverter={handleScrollToConverter}
      />

      {/* Dynamic Header Ad Banner from CMS */}
      {cmsConfig.ads.headerEnabled && cmsConfig.ads.headerHtml && (
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
          <div
            className="w-full text-center"
            dangerouslySetInnerHTML={{ __html: cmsConfig.ads.headerHtml }}
          />
        </div>
      )}

      {/* Hero Section / Landing Content with CMS configuration */}
      <Hero
        onStartConverting={handleScrollToConverter}
        config={cmsConfig}
        primaryBgClass={primaryBgClass}
        primaryBgHoverClass={primaryBgHoverClass}
        primaryTextClass={primaryTextClass}
        bgLightClass={bgLightClass}
      />

      {/* Main Interactive App Dashboard */}
      <main
        ref={converterRef}
        className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 flex-1 scroll-mt-16"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 items-start">
          {/* Left panel: Upload Dropzone & Grid preview of images (occupies 2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs transition-colors duration-200 dark:border-zinc-900 dark:bg-zinc-950">
              <h2 className="text-xl font-bold tracking-tight text-gray-900 dark:text-zinc-50 mb-1">
                Image Workspace
              </h2>
              <p className="text-xs text-gray-400 dark:text-zinc-500 mb-6">
                Add, reorder, or rotate your images. All processing is kept private in your browser.
              </p>

              <Dropzone onFilesSelected={handleFilesSelected} />
            </div>

            {images.length > 0 && (
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs transition-colors duration-200 dark:border-zinc-900 dark:bg-zinc-950">
                <ImageGrid
                  images={images}
                  onRemove={handleRemoveImage}
                  onRotate={handleRotateImage}
                  onReorder={handleReorder}
                  onPreview={(img) => setPreviewingImage(img)}
                />
              </div>
            )}
          </div>

          {/* Right panel: Settings, layout configs, and operations */}
          <div className="space-y-6 lg:col-span-1">
            <PdfOptions
              settings={settings}
              images={images}
              onSettingsChange={setSettings}
              onConvert={handleConvertPdf}
              onReset={handleResetAll}
              isProcessing={isProcessing}
            />

            <DownloadHistory
              history={history}
              onClearHistory={handleClearHistory}
              onRemoveItem={handleRemoveHistoryItem}
            />
          </div>
        </div>
      </main>

      {/* Blog Posts Library CMS Section */}
      <BlogSection
        posts={cmsConfig.blogs}
        onIncrementViews={handleIncrementBlogViews}
        primaryTextColorClass={primaryTextClass}
        bgLightColorClass={bgLightClass}
      />

      {/* FAQ Section */}
      <FaqSection
        faqs={cmsConfig.faqs}
        primaryTextColorClass={primaryTextClass}
        bgLightColorClass={bgLightClass}
      />

      {/* Contact Form & Newsletter Subscription Forms */}
      <ContactNewsletter
        onAddMessage={handleAddIncomingMessage}
        onAddSubscriber={handleAddNewsletterSubscriber}
        primaryBgClass={primaryBgClass}
        primaryBgHoverClass={primaryBgHoverClass}
        primaryTextClass={primaryTextClass}
        bgLightClass={bgLightClass}
      />

      {/* Dynamic Footer Ad Banner from CMS */}
      {cmsConfig.ads.footerEnabled && cmsConfig.ads.footerHtml && (
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <div
            className="w-full text-center"
            dangerouslySetInnerHTML={{ __html: cmsConfig.ads.footerHtml }}
          />
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-12 dark:border-zinc-900 dark:bg-zinc-950 text-center text-xs text-gray-400 dark:text-zinc-500 font-medium animate-fade-in">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <span className="font-bold text-gray-700 dark:text-zinc-300">
                {cmsConfig.general.siteName || 'PicToPDF Converter'}
              </span>
              <span className="text-gray-300 dark:text-zinc-850">|</span>
              <span>Secure Serverless PDF Utilities</span>
            </div>
            
            <div className="flex items-center gap-4">
              <a href="#features" className="hover:text-rose-500 transition-colors">Features</a>
              <span>•</span>
              <a href="#how-it-works" className="hover:text-rose-500 transition-colors">How It Works</a>
              <span>•</span>
              <a href="#faq" className="hover:text-rose-500 transition-colors">FAQ</a>
              <span>•</span>
              <a href="#contact" className="hover:text-rose-500 transition-colors font-bold">Contact Support</a>
            </div>
          </div>
          
          <div className="h-px bg-gray-100 dark:bg-zinc-900 my-6"></div>
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px]">
            <span>© 2026 {cmsConfig.general.siteName || 'PicToPDF'}. Handcrafted for private browser compilation. No cookies saved.</span>
            <div className="flex items-center gap-1.5 text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-full dark:bg-emerald-950/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              All processing fully local
            </div>
          </div>
        </div>
      </footer>

      {/* CMS Admin Panel overlay */}
      <AnimatePresence>
        {isAdminOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-white"
          >
            <AdminPanel
              config={cmsConfig}
              onUpdateConfig={handleUpdateCmsConfig}
              onClose={() => setIsAdminOpen(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Notification Popups */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-2xl border p-4 shadow-lg backdrop-blur-md max-w-sm"
            style={{
              backgroundColor: darkMode ? '#09090bdf' : '#ffffffdf',
              borderColor:
                toast.type === 'success'
                  ? 'rgba(16, 185, 129, 0.2)'
                  : toast.type === 'error'
                  ? 'rgba(239, 68, 68, 0.2)'
                  : 'rgba(120, 113, 108, 0.2)',
            }}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 animate-pulse" />
            ) : toast.type === 'error' ? (
              <AlertCircle className="h-5 w-5 text-rose-500 shrink-0" />
            ) : (
              <Info className="h-5 w-5 text-rose-400 shrink-0" />
            )}
            <span className="text-xs font-semibold text-gray-800 dark:text-zinc-200">
              {toast.message}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PDF Compilation Progress overlay modal */}
      <AnimatePresence>
        {progress.status === 'processing' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/80 backdrop-blur-xs p-4"
          >
            <div className="w-full max-w-md rounded-2xl border border-gray-150 bg-white p-8 text-center shadow-2xl dark:border-zinc-900 dark:bg-zinc-950">
              <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50/50 text-rose-500 dark:bg-rose-950/30">
                <Loader2 className="h-8 w-8 animate-spin text-rose-500" />
              </div>

              <h3 className="mt-6 text-lg font-bold text-gray-900 dark:text-zinc-50">
                Compiling PDF Document
              </h3>
              
              <p className="mt-2 text-xs text-gray-400 dark:text-zinc-500">
                Resizing and aligning layout options directly in your browser. Please do not close this tab.
              </p>

              {/* Progress Slider Bar */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs font-bold text-gray-500 dark:text-zinc-400 mb-1.5">
                  <span className="truncate max-w-[280px]">{progress.message}</span>
                  <span>{progress.percentage}%</span>
                </div>
                
                <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-zinc-900">
                  <motion.div
                    className={`h-full ${primaryBgClass}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${progress.percentage}%` }}
                    transition={{ duration: 0.2 }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Download / Preview Overlay */}
      <AnimatePresence>
        {progress.status === 'success' && previewingPdfUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/80 backdrop-blur-xs p-4"
          >
            <div className="w-full max-w-lg rounded-2xl border border-gray-150 bg-white p-8 text-center shadow-2xl dark:border-zinc-900 dark:bg-zinc-950">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-500 dark:bg-emerald-950/30 dark:text-emerald-400">
                <CheckCircle2 className="h-8 w-8" />
              </div>

              <h3 className="mt-6 text-xl font-bold text-gray-900 dark:text-zinc-50">
                Your PDF is Ready!
              </h3>
              
              <p className="mt-2 text-xs text-gray-400 dark:text-zinc-500 max-w-sm mx-auto">
                Successfully compiled <span className="font-bold text-gray-700 dark:text-zinc-300">{images.length} pages</span> into a high-quality PDF document.
              </p>

              {/* Download & Preview Actions */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    // Triggers the preview modal in PDF mode
                    setProgress({ status: 'idle', percentage: 0, message: '' });
                  }}
                  id="preview-finished-pdf-btn"
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white py-3.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 dark:border-zinc-800 dark:bg-transparent dark:text-zinc-300 dark:hover:bg-zinc-900"
                >
                  <Sparkles className="h-4 w-4 text-amber-500" />
                  Preview Document
                </button>
                
                <button
                  onClick={() => {
                    triggerDownload();
                    setProgress({ status: 'idle', percentage: 0, message: '' });
                  }}
                  id="download-finished-pdf-btn"
                  className={`flex items-center justify-center gap-1.5 rounded-xl ${primaryBgClass} ${primaryBgHoverClass} py-3.5 text-sm font-bold text-white shadow-md`}
                >
                  <Download className="h-4 w-4" />
                  Download Now
                </button>
              </div>

              <button
                onClick={() => {
                  setProgress({ status: 'idle', percentage: 0, message: '' });
                  if (previewingPdfUrl) {
                    URL.revokeObjectURL(previewingPdfUrl);
                    setPreviewingPdfUrl(null);
                  }
                  setActivePdfBlob(null);
                }}
                id="back-to-workspace-btn"
                className="mt-4 text-xs font-semibold text-gray-400 hover:text-gray-600 dark:text-zinc-500 dark:hover:text-zinc-300 transition-colors"
              >
                Back to Workspace
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* General Preview Modal (Image page or PDF compiled viewer) */}
      <PreviewModal
        isOpen={!!previewingImage || (progress.status === 'idle' && !!previewingPdfUrl)}
        onClose={() => {
          setPreviewingImage(null);
          if (progress.status === 'idle') {
            // Revoke PDF URL only if they click close inside workspace preview
            if (previewingPdfUrl) {
              URL.revokeObjectURL(previewingPdfUrl);
              setPreviewingPdfUrl(null);
            }
            setActivePdfBlob(null);
          }
        }}
        imageItem={previewingImage}
        pdfBlobUrl={progress.status === 'idle' ? previewingPdfUrl : null}
        pdfFilename={settings.filename}
        onDownload={triggerDownload}
      />
    </div>
  );
}

