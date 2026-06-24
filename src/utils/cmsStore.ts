import { CmsConfig, BlogPost, ContactMessage, AdSettings, GeneralSettings } from '../types';

const INITIAL_CMS_CONFIG: CmsConfig = {
  general: {
    siteName: 'PicToPDF',
    siteLogoText: 'PicToPDF',
    contactEmail: 'support@pictopdf.com',
    contactPhone: '+1 (555) 019-2834',
    contactAddress: '100 Security Plaza, Suite 400, San Francisco, CA',
    primaryColor: 'rose',
    seoTitle: 'PicToPDF - Premium Free Image to PDF Converter',
    seoDescription: 'Convert multiple images (JPG, PNG, WEBP) to PDF online with 100% security. Complete serverless browser-based rendering.',
    seoKeywords: 'image to pdf, png to pdf, jpg to pdf, webp to pdf, convert images, private pdf maker',
  },
  hero: {
    title: 'Convert Images to PDF',
    subtitle: 'Combine JPG, PNG, and WEBP images into a beautifully formatted PDF in seconds. All files are compiled locally inside your browser—keeping your personal data completely secure.',
    ctaText: 'Get Started Now',
  },
  features: [
    {
      id: 'feat-1',
      title: '100% Client-Side Privacy',
      desc: 'Your photos never touch an external server. The conversion is processed entirely inside your browser for zero security risk.',
      iconName: 'ShieldCheck',
    },
    {
      id: 'feat-2',
      title: 'High-Speed Local Engine',
      desc: 'Blazing fast conversion powered by HTML5 canvas, converting high-resolution images in milliseconds.',
      iconName: 'Zap',
    },
    {
      id: 'feat-3',
      title: 'Smart Layout Adjustments',
      desc: 'Easily rotate individual pictures, toggle margins, customize size dimensions, or choose auto-fit formatting.',
      iconName: 'RotateCw',
    },
    {
      id: 'feat-4',
      title: 'Dynamic Reordering',
      desc: 'Intuitive touch-friendly drag-and-drop system to adjust page ordering before triggering final compilation.',
      iconName: 'LayoutGrid',
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      question: 'Is my data secure? Do you store my uploaded photos?',
      answer: 'Absolutely. Your photos never leave your computer. This tool runs entirely on the client-side inside your browser. No files are uploaded to any external database or remote server. Your privacy is 100% guaranteed.',
    },
    {
      id: 'faq-2',
      question: 'What image formats are supported by PicToPDF?',
      answer: 'We support all major image types, including JPG, JPEG, PNG, and WEBP. You can mix and match different formats in a single PDF conversion.',
    },
    {
      id: 'faq-3',
      question: 'Can I reorder or rotate the pages before conversion?',
      answer: 'Yes! Once your files are loaded, you can drag and drop them to rearrange the page sequence. You can also rotate individual images in 90-degree increments to fix portrait or landscape orientation mismatches.',
    },
    {
      id: 'faq-4',
      question: 'Is there a limit on the number of images or file sizes?',
      answer: 'There are no software-imposed limits. You can merge as many pictures as you need. However, because everything is processed locally in your browser memory, extremely large collections of 100+ high-resolution files might depend on your system RAM.',
    },
    {
      id: 'faq-5',
      question: 'Can I use this tool offline?',
      answer: 'Yes, because all processing is compiled inside your browser using JavaScript and HTML5 canvas APIs, once the web application loads, you can use all conversion features without an active internet connection.',
    },
    {
      id: 'faq-6',
      question: 'How do Page Size option and Margins work?',
      answer: 'You can choose standard dimensions like A4, Letter, and Legal, or choose "Auto-fit" which sets each PDF page to the exact resolution of its image. Margins let you specify empty spacing (None, Small, Medium, Large) surrounding the image inside the page.',
    },
  ],
  blogs: [
    {
      id: 'post-1',
      title: 'Why Browser-Based (Client-Side) PDF Generation is a Game Changer for Privacy',
      excerpt: 'Learn why processing sensitive documents locally on your own computer is vastly safer than relying on traditional cloud uploading PDF services.',
      content: `In an era of rising data leaks and ransomware threats, uploading personal documents like scanned IDs, tax paperwork, or family photos to remote online converters represents an unnecessary security vulnerability. 

Traditional online tools process files on distant server databases. These servers cache, store, or potentially analyze your private content. 

### Enter PicToPDF & Serverless Operations

With modern web technologies like HTML5 canvas APIs and high-performance compilation frameworks, document conversion no longer requires backend servers. 

Here are three key reasons client-side converters are the future of file processing:
1. **Zero Server Footprint**: Your photos never travel over the network. They remain strictly in your local memory.
2. **Offline-Ready Support**: Once loaded, you can sever your internet connection and convert documents safely while off-grid.
3. **Instant Rendering Speed**: Bypassing server upload and download queue times means instant PDF builds right on your graphics chip.

Keep your paperwork safe by verifying that tools use client-only workflows!`,
      coverImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop',
      date: '2026-06-20',
      author: 'Sarah Jenkins',
      category: 'Privacy & Security',
      tags: ['Privacy', 'PDF Maker', 'Web Dev'],
      status: 'published',
      views: 1342,
    },
    {
      id: 'post-2',
      title: '5 Tips to Format Your Scanned Document Photos for Crystal Clear PDF Output',
      excerpt: 'Struggling with blurry scans? Discover our proven photography and alignment setup tips to guarantee professional PDF presentation.',
      content: `Creating high-quality PDFs from smartphone photos of physical documents is incredibly convenient, but poor lighting or angles can ruin readability. 

Follow these easy adjustments to generate professional-looking document archives:

### 1. Optimize Lighting Contrast
Avoid shadows by shooting next to a bright window or under direct overhead lights. If shadows persist, enable your phone's built-in flashlight flash.

### 2. Capture Flat Angles
Never hold the document in your hand. Lay the sheet completely flat on a dark contrasting surface. Hold your device parallel to the table.

### 3. Crop Margins Cleanly
Make sure the document boundaries are parallel to your camera viewport. Our compiler lets you set page sizing and margins to align the text.

### 4. Enable Local Compression wisely
If you need small files to email, choose the "Medium" quality preset. For formal submissions, toggle "High (Clear)" compression.`,
      coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop',
      date: '2026-06-22',
      author: 'David Chen',
      category: 'Tutorials',
      tags: ['Tutorial', 'Productivity', 'Scanner'],
      status: 'published',
      views: 894,
    }
  ],
  messages: [
    {
      id: 'msg-1',
      name: 'Michael Miller',
      email: 'michael.m@example.com',
      subject: 'Feature request for multi-format merge',
      message: 'Hello, your converter is absolutely fantastic and super fast. Is there any plan to support adding direct Word files (.docx) alongside images? Keep up the amazing offline-first work!',
      timestamp: Date.now() - 3 * 3600 * 1000,
      read: false,
    },
    {
      id: 'msg-2',
      name: 'Elena Rostova',
      email: 'elena_r@example.com',
      subject: 'Security Audit & Corporate Usage',
      message: 'We are a small medical research group looking to deploy your tool locally inside our intranet environment. Since it works entirely in browser, is there any tracking pixel or Google Analytics script embedded that sends telemetry?',
      timestamp: Date.now() - 24 * 3600 * 1000,
      read: true,
      replied: true,
      replyText: 'Hi Elena, thank you! PicToPDF runs 100% locally with zero external network phone-homes. You are completely free to save the static HTML and run it securely offline in your intranet.',
    }
  ],
  subscribers: [
    'contact@techfocus.net',
    'jane.doe@marketingcorp.org',
    'sub_seeker@gmail.com'
  ],
  ads: {
    headerEnabled: true,
    headerHtml: '<div class="bg-gradient-to-r from-zinc-100 to-gray-200 dark:from-zinc-900 dark:to-zinc-800 p-3 rounded-xl border border-gray-200 dark:border-zinc-800 text-center text-[10px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest">⚡ Premium Sponsor Slot: Ad Content ⚡</div>',
    sidebarEnabled: false,
    sidebarHtml: '<div class="bg-rose-50/20 p-4 border border-rose-100 dark:border-rose-950 rounded-xl text-center text-xs">🚀 Upgrade to Premium to remove all workspace widgets!</div>',
    footerEnabled: true,
    footerHtml: '<div class="bg-gray-100 dark:bg-zinc-900/60 p-4 rounded-xl border border-gray-200 dark:border-zinc-800 text-center text-xs text-gray-500">Sponsored link: <a href="#" class="text-rose-500 hover:underline">Secure Cloud Storage Partner</a></div>',
  }
};

const STORAGE_KEY = 'pictopdf_cms_config';

export function getCmsConfig(): CmsConfig {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_CMS_CONFIG));
    return INITIAL_CMS_CONFIG;
  }
  const trimmed = stored.trim();
  if (!trimmed.startsWith('{')) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_CMS_CONFIG));
    return INITIAL_CMS_CONFIG;
  }
  try {
    return JSON.parse(trimmed);
  } catch (e) {
    console.error('Error loading CMS settings, resetting to default', e);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_CMS_CONFIG));
    return INITIAL_CMS_CONFIG;
  }
}

export function saveCmsConfig(config: CmsConfig): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
}

// Global hook for tailwind theme colors
export const COLOR_THEMES = {
  rose: {
    primary: 'rose-500',
    primaryHover: 'rose-600',
    text: 'text-rose-500 dark:text-rose-400',
    bg: 'bg-rose-500',
    bgLight: 'bg-rose-50 dark:bg-rose-950/30',
    border: 'border-rose-200 dark:border-rose-950',
    gradient: 'from-rose-500 to-orange-500',
    gradientHover: 'from-rose-600 to-orange-600',
  },
  indigo: {
    primary: 'indigo-500',
    primaryHover: 'indigo-600',
    text: 'text-indigo-500 dark:text-indigo-400',
    bg: 'bg-indigo-500',
    bgLight: 'bg-indigo-50 dark:bg-indigo-950/30',
    border: 'border-indigo-200 dark:border-indigo-950',
    gradient: 'from-indigo-500 to-blue-500',
    gradientHover: 'from-indigo-600 to-blue-600',
  },
  emerald: {
    primary: 'emerald-500',
    primaryHover: 'emerald-600',
    text: 'text-emerald-500 dark:text-emerald-400',
    bg: 'bg-emerald-500',
    bgLight: 'bg-emerald-50 dark:bg-emerald-950/30',
    border: 'border-emerald-200 dark:border-emerald-950',
    gradient: 'from-emerald-500 to-teal-500',
    gradientHover: 'from-emerald-600 to-teal-600',
  },
  violet: {
    primary: 'violet-500',
    primaryHover: 'violet-600',
    text: 'text-violet-500 dark:text-violet-400',
    bg: 'bg-violet-500',
    bgLight: 'bg-violet-50 dark:bg-violet-950/30',
    border: 'border-violet-200 dark:border-violet-950',
    gradient: 'from-violet-500 to-fuchsia-500',
    gradientHover: 'from-violet-600 to-fuchsia-600',
  },
  amber: {
    primary: 'amber-500',
    primaryHover: 'amber-600',
    text: 'text-amber-500 dark:text-amber-400',
    bg: 'bg-amber-500',
    bgLight: 'bg-amber-50 dark:bg-amber-950/30',
    border: 'border-amber-200 dark:border-amber-950',
    gradient: 'from-amber-500 to-orange-500',
    gradientHover: 'from-amber-600 to-orange-600',
  },
};
