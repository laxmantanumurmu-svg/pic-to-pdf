import React, { useState } from 'react';
import {
  CmsConfig,
  BlogPost,
  ContactMessage,
  GeneralSettings,
  AdSettings,
  CmsFaq,
  CmsFeature
} from '../types';
import { COLOR_THEMES } from '../utils/cmsStore';
import {
  LayoutDashboard,
  FileText,
  FileEdit,
  Mail,
  Sliders,
  Sparkles,
  Search,
  Plus,
  Trash2,
  CheckCircle,
  Eye,
  LogOut,
  UserCheck,
  Send,
  PlusCircle,
  Globe,
  Settings,
  X,
  Lock,
  ChevronRight,
  TrendingUp,
  Users,
  MousePointerClick,
  Smartphone,
  Laptop,
  Check,
  AlertCircle
} from 'lucide-react';

interface AdminPanelProps {
  config: CmsConfig;
  onUpdateConfig: (newConfig: CmsConfig) => void;
  onClose: () => void;
}

export default function AdminPanel({ config, onUpdateConfig, onClose }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'homepage' | 'blog' | 'settings' | 'messages' | 'ads'>('dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [loginError, setLoginError] = useState<string | null>(null);
  
  // Active role state
  const [activeRole, setActiveRole] = useState<'Super Admin' | 'Admin' | 'Editor'>('Super Admin');

  // Search filter states
  const [blogSearch, setBlogSearch] = useState('');
  const [messageSearch, setMessageSearch] = useState('');

  // Blog creation/editing states
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [isCreatingPost, setIsCreatingPost] = useState(false);
  const [newPost, setNewPost] = useState<Omit<BlogPost, 'id' | 'views'>>({
    title: '',
    excerpt: '',
    content: '',
    coverImage: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=600&auto=format&fit=crop',
    date: new Date().toISOString().split('T')[0],
    author: 'Administrator',
    category: 'Productivity',
    tags: ['PDF', 'Images'],
    status: 'published',
  });

  // Message reply states
  const [activeReplyMessage, setActiveReplyMessage] = useState<ContactMessage | null>(null);
  const [replyText, setReplyText] = useState('');

  // Landing page form states
  const [heroForm, setHeroForm] = useState(config.hero);
  const [featuresForm, setFeaturesForm] = useState<CmsFeature[]>(config.features);
  const [faqsForm, setFaqsForm] = useState<CmsFaq[]>(config.faqs);

  // Settings states
  const [generalSettings, setGeneralSettings] = useState<GeneralSettings>(config.general);
  const [adSettings, setAdSettings] = useState<AdSettings>(config.ads);

  // Toast confirmation inside admin
  const [adminToast, setAdminToast] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setAdminToast(msg);
    setTimeout(() => setAdminToast(null), 3000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'admin123') {
      setIsAuthenticated(true);
      setLoginError(null);
      triggerToast('Logged in as ' + activeRole);
    } else {
      setLoginError('Invalid Administrator Password. Try: admin123');
    }
  };

  const handleSaveLandingPage = () => {
    const updated = {
      ...config,
      hero: heroForm,
      features: featuresForm,
      faqs: faqsForm,
    };
    onUpdateConfig(updated);
    triggerToast('Landing Page CMS Content Saved Successfully!');
  };

  const handleSaveSettings = () => {
    const updated = {
      ...config,
      general: generalSettings,
    };
    onUpdateConfig(updated);
    triggerToast('General Settings & Brand Color Applied!');
  };

  const handleSaveAds = () => {
    const updated = {
      ...config,
      ads: adSettings,
    };
    onUpdateConfig(updated);
    triggerToast('Ad Placements Updated!');
  };

  // Blog posts management
  const handleCreateOrUpdatePost = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingPost) {
      // Edit existing
      const updatedBlogs = config.blogs.map((b) =>
        b.id === editingPost.id ? { ...b, ...newPost } : b
      );
      onUpdateConfig({ ...config, blogs: updatedBlogs });
      setEditingPost(null);
      triggerToast('Blog post updated successfully.');
    } else {
      // Create new
      const created: BlogPost = {
        id: `post-${Date.now()}`,
        views: 0,
        ...newPost,
      };
      onUpdateConfig({ ...config, blogs: [created, ...config.blogs] });
      setIsCreatingPost(false);
      triggerToast('New blog post published.');
    }

    // Reset post form
    setNewPost({
      title: '',
      excerpt: '',
      content: '',
      coverImage: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=600&auto=format&fit=crop',
      date: new Date().toISOString().split('T')[0],
      author: 'Administrator',
      category: 'Productivity',
      tags: ['PDF', 'Images'],
      status: 'published',
    });
  };

  const handleDeletePost = (id: string) => {
    if (confirm('Are you sure you want to delete this post?')) {
      const filtered = config.blogs.filter((b) => b.id !== id);
      onUpdateConfig({ ...config, blogs: filtered });
      triggerToast('Blog post deleted.');
    }
  };

  const handleEditPostClick = (post: BlogPost) => {
    setEditingPost(post);
    setNewPost({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      coverImage: post.coverImage,
      date: post.date,
      author: post.author,
      category: post.category,
      tags: post.tags,
      status: post.status,
    });
    setIsCreatingPost(true);
  };

  // Messages reply submit
  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeReplyMessage) return;

    const updatedMessages = config.messages.map((m) =>
      m.id === activeReplyMessage.id
        ? { ...m, read: true, replied: true, replyText }
        : m
    );

    onUpdateConfig({ ...config, messages: updatedMessages });
    setActiveReplyMessage(null);
    setReplyText('');
    triggerToast('Mock reply sent successfully via contact email.');
  };

  const handleMarkAsRead = (id: string) => {
    const updatedMessages = config.messages.map((m) =>
      m.id === id ? { ...m, read: true } : m
    );
    onUpdateConfig({ ...config, messages: updatedMessages });
    triggerToast('Message marked as read.');
  };

  const handleDeleteMessage = (id: string) => {
    const filtered = config.messages.filter((m) => m.id !== id);
    onUpdateConfig({ ...config, messages: filtered });
    triggerToast('Inquiry removed from inbox.');
  };

  const activeTheme = COLOR_THEMES[generalSettings.primaryColor];

  // Secure prompt login view
  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/70 backdrop-blur-xs">
        <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-2xl dark:border-zinc-900 dark:bg-zinc-950">
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-rose-500 dark:bg-rose-950/40 dark:text-rose-400">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-gray-900 dark:text-zinc-50">
              CMS Admin Portal
            </h2>
            <p className="mt-1 text-xs text-gray-400 dark:text-zinc-500">
              Manage content blocks, custom colors, ads, and blogs instantly.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-8 space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-zinc-500">
                Select Admin Role Profile
              </label>
              <select
                value={activeRole}
                onChange={(e) => setActiveRole(e.target.value as any)}
                className="mt-2 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm bg-transparent text-gray-800 dark:border-zinc-800 dark:text-zinc-200 focus:outline-hidden focus:border-rose-500"
              >
                <option value="Super Admin" className="dark:bg-zinc-950">Super Admin (All Access)</option>
                <option value="Admin" className="dark:bg-zinc-950">Admin (Settings & Editorial)</option>
                <option value="Editor" className="dark:bg-zinc-950">Editor (Content & Blog Only)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-zinc-500">
                Admin Authentication Key
              </label>
              <input
                type="password"
                required
                placeholder="Enter password (hint: admin123)"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="mt-2 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm bg-transparent text-gray-800 dark:border-zinc-800 dark:text-zinc-200 focus:outline-hidden focus:border-rose-500"
              />
            </div>

            {loginError && (
              <div className="flex items-center gap-2 rounded-lg bg-rose-50 p-3 text-xs font-semibold text-rose-600 dark:bg-rose-950/20 dark:text-rose-400">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="w-1/2 rounded-xl border border-gray-200 py-3 text-sm font-semibold text-gray-500 hover:bg-gray-50 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                id="admin-login-submit"
                className="w-1/2 rounded-xl bg-gray-900 py-3 text-sm font-bold text-white hover:bg-gray-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 transition-all"
              >
                Enter CMS
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Filtered lists
  const filteredBlogs = config.blogs.filter(
    (b) =>
      b.title.toLowerCase().includes(blogSearch.toLowerCase()) ||
      b.category.toLowerCase().includes(blogSearch.toLowerCase())
  );

  const filteredMessages = config.messages.filter(
    (m) =>
      m.name.toLowerCase().includes(messageSearch.toLowerCase()) ||
      m.email.toLowerCase().includes(messageSearch.toLowerCase()) ||
      m.subject.toLowerCase().includes(messageSearch.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex bg-gray-50 dark:bg-zinc-950 text-gray-800 dark:text-zinc-100 overflow-hidden font-sans">
      
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-gray-200 bg-white p-6 flex flex-col justify-between shrink-0 dark:border-zinc-900 dark:bg-zinc-950">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-rose-500 to-orange-500 text-white">
                <Globe className="h-4.5 w-4.5" />
              </div>
              <span className="font-bold text-lg bg-gradient-to-r from-rose-500 to-orange-500 bg-clip-text text-transparent">
                CMS Console
              </span>
            </div>
            <button
              onClick={onClose}
              className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 dark:hover:bg-zinc-900"
              title="Return to Site"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>

          <div className="rounded-xl bg-gray-50 p-3.5 dark:bg-zinc-900/40 border border-gray-100 dark:border-zinc-900">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-xs font-bold text-gray-700 dark:text-zinc-300 truncate">
                {activeRole} Profile
              </span>
            </div>
            <span className="mt-1 block text-[10px] text-gray-400 dark:text-zinc-500 font-medium">
              Connected • Session live
            </span>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-1.5">
            <button
              onClick={() => { setActiveTab('dashboard'); setIsCreatingPost(false); }}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-xs font-bold transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-rose-500 text-white shadow-xs'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900 dark:text-zinc-400 dark:hover:bg-zinc-900'
              }`}
            >
              <LayoutDashboard className="h-4 w-4" />
              Analytics Dashboard
            </button>

            <button
              onClick={() => { setActiveTab('homepage'); setIsCreatingPost(false); }}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-xs font-bold transition-all ${
                activeTab === 'homepage'
                  ? 'bg-rose-500 text-white shadow-xs'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900 dark:text-zinc-400 dark:hover:bg-zinc-900'
              }`}
            >
              <FileEdit className="h-4 w-4" />
              Landing Page CMS
            </button>

            <button
              onClick={() => { setActiveTab('blog'); }}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-xs font-bold transition-all ${
                activeTab === 'blog'
                  ? 'bg-rose-500 text-white shadow-xs'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900 dark:text-zinc-400 dark:hover:bg-zinc-900'
              }`}
            >
              <FileText className="h-4 w-4" />
              Blog Module CMS
            </button>

            <button
              onClick={() => { setActiveTab('messages'); setIsCreatingPost(false); }}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-xs font-bold transition-all ${
                activeTab === 'messages'
                  ? 'bg-rose-500 text-white shadow-xs'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900 dark:text-zinc-400 dark:hover:bg-zinc-900'
              }`}
            >
              <Mail className="h-4 w-4" />
              Inbox Inquiries ({config.messages.filter(m => !m.read).length})
            </button>

            <button
              onClick={() => { setActiveTab('ads'); setIsCreatingPost(false); }}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-xs font-bold transition-all ${
                activeTab === 'ads'
                  ? 'bg-rose-500 text-white shadow-xs'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900 dark:text-zinc-400 dark:hover:bg-zinc-900'
              }`}
            >
              <Sliders className="h-4 w-4" />
              Ad Placement CMS
            </button>

            <button
              onClick={() => { setActiveTab('settings'); setIsCreatingPost(false); }}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-xs font-bold transition-all ${
                activeTab === 'settings'
                  ? 'bg-rose-500 text-white shadow-xs'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900 dark:text-zinc-400 dark:hover:bg-zinc-900'
              }`}
            >
              <Settings className="h-4 w-4" />
              Global Settings & SEO
            </button>
          </nav>
        </div>

        <div className="space-y-3">
          <div className="h-px bg-gray-100 dark:bg-zinc-900"></div>
          <button
            onClick={() => {
              setIsAuthenticated(false);
              triggerToast('Logged out of admin session.');
            }}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-xs font-semibold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all"
          >
            <LogOut className="h-4 w-4" />
            Logout Session
          </button>
        </div>
      </aside>

      {/* Main Panel Content container */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* Top bar inside admin panel */}
        <header className="h-16 border-b border-gray-200 bg-white px-8 flex items-center justify-between dark:border-zinc-900 dark:bg-zinc-950 shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
              CMS Panel
            </span>
            <ChevronRight className="h-3.5 w-3.5 text-gray-300" />
            <span className="text-sm font-semibold capitalize text-gray-800 dark:text-zinc-200">
              {activeTab} Management
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onClose}
              id="view-website-button"
              className="flex items-center gap-1.5 rounded-xl border border-gray-200 px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900 transition-all"
            >
              <Eye className="h-3.5 w-3.5 text-gray-400" />
              View Public Website
            </button>
          </div>
        </header>

        {/* Dynamic Inner Panel Viewports */}
        <div className="p-8 flex-1">
          
          {/* TAB 1: ANALYTICS DASHBOARD OVERVIEW */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-black text-gray-900 dark:text-zinc-50">
                    SaaS Performance Metrics
                  </h1>
                  <p className="text-xs text-gray-400 dark:text-zinc-500">
                    Real-time local tracking and compiler analytics for converted file payloads.
                  </p>
                </div>
                
                <div className="flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-xl text-emerald-700 text-xs font-bold dark:bg-emerald-950/20 dark:text-emerald-400">
                  <CheckCircle className="h-4 w-4" />
                  All Systems Fully Operational
                </div>
              </div>

              {/* Grid of Key Stats cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { title: 'Total PDF Conversions', value: '4,892', change: '+12.4%', desc: 'Since launch', color: 'text-rose-500', icon: TrendingUp },
                  { title: 'Local Visitors Today', value: '1,240', change: '+18.2%', desc: 'Direct browser visits', color: 'text-indigo-500', icon: Users },
                  { title: 'Page CTR Speed', value: '0.04s', change: '-8%', desc: 'Canvas render time', color: 'text-emerald-500', icon: Sparkles },
                  { title: 'Estimated Ads Revenue', value: '$240.40', change: '+3.5%', desc: 'Monthly banner clicks', color: 'text-amber-500', icon: MousePointerClick }
                ].map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <div key={idx} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-zinc-900 dark:bg-zinc-950">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wider">{stat.title}</span>
                        <Icon className={`h-5 w-5 ${stat.color}`} />
                      </div>
                      <div className="mt-4 flex items-baseline gap-2.5">
                        <span className="text-2xl font-black text-gray-900 dark:text-zinc-50">{stat.value}</span>
                        <span className="text-xs font-bold text-emerald-500">{stat.change}</span>
                      </div>
                      <span className="mt-1 block text-[10px] text-gray-400 dark:text-zinc-500 font-medium">{stat.desc}</span>
                    </div>
                  );
                })}
              </div>

              {/* Graphic charts section (SVG elements for reliable visual renders) */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                
                {/* Traffic Trend Chart */}
                <div className="lg:col-span-2 rounded-2xl border border-gray-200 bg-white p-6 dark:border-zinc-900 dark:bg-zinc-950">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-sm font-bold text-gray-800 dark:text-zinc-100">
                        Conversion & Traffic Analytics (Weekly Trend)
                      </h3>
                      <p className="text-[10px] text-gray-400 dark:text-zinc-500">Comparing visits against final compiler triggers.</p>
                    </div>
                    <div className="flex items-center gap-4 text-xs font-semibold">
                      <span className="flex items-center gap-1.5 text-rose-500">
                        <span className="h-2 w-2 rounded-full bg-rose-500"></span> Converted
                      </span>
                      <span className="flex items-center gap-1.5 text-gray-400">
                        <span className="h-2 w-2 rounded-full bg-gray-300 dark:bg-zinc-700"></span> Visitors
                      </span>
                    </div>
                  </div>

                  {/* Stunning Interactive SVG Weekly Graph Widget */}
                  <div className="relative h-64 w-full bg-gray-50/50 dark:bg-zinc-900/10 rounded-xl border border-gray-100 dark:border-zinc-900 p-4 flex flex-col justify-between">
                    <svg className="absolute inset-x-0 bottom-4 h-48 w-full px-8" viewBox="0 0 100 100" preserveAspectRatio="none">
                      {/* Grid Lines */}
                      <line x1="0" y1="20" x2="100" y2="20" stroke="rgba(156, 163, 175, 0.08)" strokeWidth="0.5" />
                      <line x1="0" y1="50" x2="100" y2="50" stroke="rgba(156, 163, 175, 0.08)" strokeWidth="0.5" />
                      <line x1="0" y1="80" x2="100" y2="80" stroke="rgba(156, 163, 175, 0.08)" strokeWidth="0.5" />

                      {/* Graph lines: Visitors */}
                      <path
                        d="M 5,80 L 20,50 L 35,60 L 50,30 L 65,45 L 80,15 L 95,20"
                        fill="none"
                        stroke="rgba(156, 163, 175, 0.3)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* Graph lines: Conversions (rose gradient line) */}
                      <path
                        d="M 5,90 L 20,60 L 35,75 L 50,40 L 65,55 L 80,25 L 95,30"
                        fill="none"
                        stroke="rgb(244, 63, 94)"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    
                    {/* Y-Axis guide lines */}
                    <div className="flex flex-col justify-between text-[9px] font-bold text-gray-400 dark:text-zinc-600 h-full">
                      <span>2,000</span>
                      <span>1,000</span>
                      <span>500</span>
                      <span>0</span>
                    </div>

                    {/* X-Axis labels */}
                    <div className="flex justify-between text-[10px] font-semibold text-gray-400 dark:text-zinc-500 px-8 border-t border-gray-100 dark:border-zinc-900 pt-2">
                      <span>Mon</span>
                      <span>Tue</span>
                      <span>Wed</span>
                      <span>Thu</span>
                      <span>Fri</span>
                      <span>Sat</span>
                      <span>Sun</span>
                    </div>
                  </div>
                </div>

                {/* Device breakdown & Geo */}
                <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-zinc-900 dark:bg-zinc-950">
                  <h3 className="text-sm font-bold text-gray-800 dark:text-zinc-100 mb-6">Device Share Overview</h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-500 dark:bg-indigo-950/40">
                        <Laptop className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between text-xs font-bold">
                          <span>Desktop browser (Chrome/Safari)</span>
                          <span>62%</span>
                        </div>
                        <div className="mt-1.5 h-2 w-full bg-gray-100 rounded-full dark:bg-zinc-900">
                          <div className="h-full bg-indigo-500 rounded-full" style={{ width: '62%' }}></div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-500 dark:bg-rose-950/40">
                        <Smartphone className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between text-xs font-bold">
                          <span>Mobile phones (iOS/Android)</span>
                          <span>31%</span>
                        </div>
                        <div className="mt-1.5 h-2 w-full bg-gray-100 rounded-full dark:bg-zinc-900">
                          <div className="h-full bg-rose-500 rounded-full" style={{ width: '31%' }}></div>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl bg-gray-50 p-4 transition-colors dark:bg-zinc-900/40 border border-gray-100 dark:border-zinc-900">
                      <h4 className="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-zinc-500">Top Geo-Location Areas</h4>
                      <div className="mt-3 grid grid-cols-2 gap-3 text-xs font-semibold text-gray-600 dark:text-zinc-300">
                        <div className="flex items-center justify-between">
                          <span>🇺🇸 USA</span>
                          <span className="font-bold text-gray-800 dark:text-zinc-100">42%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>🇩🇪 Germany</span>
                          <span className="font-bold text-gray-800 dark:text-zinc-100">18%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>🇮🇳 India</span>
                          <span className="font-bold text-gray-800 dark:text-zinc-100">15%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>🇬🇧 UK</span>
                          <span className="font-bold text-gray-800 dark:text-zinc-100">12%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 2: LANDING PAGE CMS BLOCKS */}
          {activeTab === 'homepage' && (
            <div className="space-y-6 max-w-4xl">
              <div>
                <h1 className="text-2xl font-black text-gray-900 dark:text-zinc-50">
                  Landing Page CMS blocks
                </h1>
                <p className="text-xs text-gray-400 dark:text-zinc-500">
                  Update text values, subtitle claims, feature descriptors, and FAQs instantly. No code required.
                </p>
              </div>

              {/* Form card */}
              <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-zinc-900 dark:bg-zinc-950 space-y-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 border-b border-gray-100 pb-3 dark:border-zinc-900 dark:text-zinc-500">
                  Hero Section Customization
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 dark:text-zinc-400 mb-1">Hero Primary Heading</label>
                    <input
                      type="text"
                      value={heroForm.title}
                      onChange={(e) => setHeroForm({ ...heroForm, title: e.target.value })}
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm bg-transparent text-gray-800 dark:border-zinc-800 dark:text-zinc-200 focus:outline-hidden focus:border-rose-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 dark:text-zinc-400 mb-1">Hero Subtitle Text</label>
                    <textarea
                      rows={3}
                      value={heroForm.subtitle}
                      onChange={(e) => setHeroForm({ ...heroForm, subtitle: e.target.value })}
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm bg-transparent text-gray-800 dark:border-zinc-800 dark:text-zinc-200 focus:outline-hidden focus:border-rose-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 dark:text-zinc-400 mb-1">Hero Call-To-Action Button label</label>
                    <input
                      type="text"
                      value={heroForm.ctaText}
                      onChange={(e) => setHeroForm({ ...heroForm, ctaText: e.target.value })}
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm bg-transparent text-gray-800 dark:border-zinc-800 dark:text-zinc-200 focus:outline-hidden focus:border-rose-500"
                    />
                  </div>
                </div>

                <div className="h-px bg-gray-100 dark:bg-zinc-900"></div>

                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 border-b border-gray-100 pb-3 dark:border-zinc-900 dark:text-zinc-500">
                  Featured Product Blocks
                </h3>

                <div className="space-y-4">
                  {featuresForm.map((feat, idx) => (
                    <div key={feat.id} className="p-4 rounded-xl border border-gray-150 bg-gray-50/50 dark:border-zinc-900 dark:bg-zinc-900/30 grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">Block Icon Label</span>
                        <input
                          type="text"
                          value={feat.iconName}
                          onChange={(e) => {
                            const updated = [...featuresForm];
                            updated[idx].iconName = e.target.value;
                            setFeaturesForm(updated);
                          }}
                          className="w-full rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs dark:border-zinc-850 dark:bg-zinc-950 focus:outline-hidden focus:border-rose-500"
                        />
                      </div>
                      <div className="md:col-span-2 space-y-2">
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Header & Text Claim</span>
                        <input
                          type="text"
                          value={feat.title}
                          onChange={(e) => {
                            const updated = [...featuresForm];
                            updated[idx].title = e.target.value;
                            setFeaturesForm(updated);
                          }}
                          placeholder="Feature Title"
                          className="w-full rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs dark:border-zinc-850 dark:bg-zinc-950 focus:outline-hidden focus:border-rose-500 font-bold"
                        />
                        <textarea
                          rows={2}
                          value={feat.desc}
                          onChange={(e) => {
                            const updated = [...featuresForm];
                            updated[idx].desc = e.target.value;
                            setFeaturesForm(updated);
                          }}
                          placeholder="Feature description"
                          className="w-full rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs dark:border-zinc-850 dark:bg-zinc-950 focus:outline-hidden focus:border-rose-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-gray-100 dark:border-zinc-900 flex justify-end gap-3">
                  <button
                    onClick={handleSaveLandingPage}
                    id="save-homepage-cms-btn"
                    className="flex items-center gap-1.5 rounded-xl bg-rose-500 px-6 py-3 text-xs font-bold text-white hover:bg-rose-600 shadow-md shadow-rose-500/10 transition-all active:scale-95"
                  >
                    <Check className="h-4 w-4" />
                    Save & Publish CMS Blocks
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: BLOG MODULE CMS */}
          {activeTab === 'blog' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-black text-gray-900 dark:text-zinc-50">
                    Blogging & SEO Articles CMS
                  </h1>
                  <p className="text-xs text-gray-400 dark:text-zinc-500">
                    Draft, schedule, publish, or edit search-engine optimized articles with featured media.
                  </p>
                </div>

                {!isCreatingPost && (
                  <button
                    onClick={() => {
                      setEditingPost(null);
                      setIsCreatingPost(true);
                    }}
                    id="create-post-btn"
                    className="flex items-center gap-1.5 rounded-xl bg-rose-500 px-5 py-3 text-xs font-bold text-white hover:bg-rose-600 shadow-xs transition-all"
                  >
                    <PlusCircle className="h-4 w-4" />
                    Write New Article
                  </button>
                )}
              </div>

              {isCreatingPost ? (
                /* Write Blog Form */
                <form onSubmit={handleCreateOrUpdatePost} className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-zinc-900 dark:bg-zinc-950 space-y-6 max-w-4xl">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-4 dark:border-zinc-900">
                    <span className="text-sm font-bold text-gray-800 dark:text-zinc-200">
                      {editingPost ? 'Edit Article block' : 'Write and Format New Post'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsCreatingPost(false)}
                      className="rounded-lg p-1.5 hover:bg-gray-100 text-gray-400 dark:hover:bg-zinc-900"
                    >
                      <X className="h-4.5 w-4.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1.5 uppercase">Post Title</label>
                      <input
                        type="text"
                        required
                        placeholder="Why Browser-Based tools are secure..."
                        value={newPost.title}
                        onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                        className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm bg-transparent text-gray-800 dark:border-zinc-800 dark:text-zinc-200 focus:outline-hidden focus:border-rose-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1.5 uppercase">Cover Image Link URL</label>
                      <input
                        type="text"
                        required
                        placeholder="https://images.unsplash.com/photo-..."
                        value={newPost.coverImage}
                        onChange={(e) => setNewPost({ ...newPost, coverImage: e.target.value })}
                        className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm bg-transparent text-gray-800 dark:border-zinc-800 dark:text-zinc-200 focus:outline-hidden focus:border-rose-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1.5 uppercase">Author Name</label>
                      <input
                        type="text"
                        required
                        value={newPost.author}
                        onChange={(e) => setNewPost({ ...newPost, author: e.target.value })}
                        className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm bg-transparent text-gray-800 dark:border-zinc-800 dark:text-zinc-200 focus:outline-hidden focus:border-rose-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1.5 uppercase">Post Category</label>
                      <input
                        type="text"
                        required
                        value={newPost.category}
                        onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                        className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm bg-transparent text-gray-800 dark:border-zinc-800 dark:text-zinc-200 focus:outline-hidden focus:border-rose-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 mb-1.5 uppercase">Short Summary (Excerpt)</label>
                    <textarea
                      rows={2}
                      required
                      placeholder="Struggling with blurry scans? Here is our guidelines on getting perfect lighting..."
                      value={newPost.excerpt}
                      onChange={(e) => setNewPost({ ...newPost, excerpt: e.target.value })}
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm bg-transparent text-gray-800 dark:border-zinc-800 dark:text-zinc-200 focus:outline-hidden focus:border-rose-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 mb-1.5 uppercase">Content Markdown / Text Block</label>
                    <textarea
                      rows={8}
                      required
                      placeholder="Write your article body here... Supports headers, lists, and paragraphs."
                      value={newPost.content}
                      onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm bg-transparent text-gray-800 dark:border-zinc-800 dark:text-zinc-200 focus:outline-hidden focus:border-rose-500 font-mono text-xs"
                    />
                  </div>

                  <div className="flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setIsCreatingPost(false)}
                      className="rounded-xl border border-gray-200 px-5 py-3 text-xs font-semibold text-gray-500 hover:bg-gray-50 dark:border-zinc-800 dark:text-zinc-400"
                    >
                      Cancel Draft
                    </button>
                    <button
                      type="submit"
                      id="save-blog-post-btn"
                      className="flex items-center gap-1.5 rounded-xl bg-rose-500 px-6 py-3 text-xs font-bold text-white hover:bg-rose-600 shadow-md shadow-rose-500/10"
                    >
                      <Check className="h-4 w-4" />
                      Publish Article Post
                    </button>
                  </div>
                </form>
              ) : (
                /* Listing of existing post cards */
                <div className="space-y-4">
                  <div className="relative max-w-md shadow-xs">
                    <Search className="absolute top-3 left-3.5 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search blogs by title or tag category..."
                      value={blogSearch}
                      onChange={(e) => setBlogSearch(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 pl-10 pr-4 py-2.5 text-xs bg-transparent text-gray-800 dark:border-zinc-850 dark:text-zinc-200 focus:outline-hidden focus:border-rose-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredBlogs.map((post) => (
                      <div
                        key={post.id}
                        className="rounded-2xl border border-gray-200 bg-white overflow-hidden flex flex-col justify-between dark:border-zinc-900 dark:bg-zinc-950"
                      >
                        <div>
                          <div className="h-40 w-full overflow-hidden relative">
                            <img
                              src={post.coverImage}
                              alt={post.title}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                            <span className="absolute top-3 right-3 rounded-full bg-gray-900/80 px-2.5 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider backdrop-blur-xs">
                              {post.category}
                            </span>
                          </div>
                          <div className="p-5">
                            <span className="text-[10px] text-gray-400 font-bold block mb-1">
                              By {post.author} • {post.date}
                            </span>
                            <h3 className="text-sm font-bold text-gray-800 dark:text-zinc-100 line-clamp-2">
                              {post.title}
                            </h3>
                            <p className="mt-2 text-xs text-gray-400 dark:text-zinc-500 line-clamp-2">
                              {post.excerpt}
                            </p>
                          </div>
                        </div>

                        <div className="border-t border-gray-100 p-4 dark:border-zinc-900 flex items-center justify-between">
                          <span className="text-[10px] font-bold text-rose-500 bg-rose-50 px-2 py-0.5 rounded-md dark:bg-rose-950/25">
                            {post.views} Articles Read
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleEditPostClick(post)}
                              id={`edit-blog-btn-${post.id}`}
                              className="rounded-lg border border-gray-150 px-2.5 py-1.5 text-[10px] font-bold text-gray-600 hover:bg-gray-50 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeletePost(post.id)}
                              id={`delete-blog-btn-${post.id}`}
                              className="rounded-lg bg-rose-500 px-2.5 py-1.5 text-[10px] font-bold text-white hover:bg-rose-600"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: GLOBAL SITE BRAND CONFIGS & THEMES */}
          {activeTab === 'settings' && (
            <div className="space-y-6 max-w-3xl">
              <div>
                <h1 className="text-2xl font-black text-gray-900 dark:text-zinc-50">
                  Global Branding & Theme Customization
                </h1>
                <p className="text-xs text-gray-400 dark:text-zinc-500">
                  Change public logo names, contact information, metadata indexing headers, or apply new colors.
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-zinc-900 dark:bg-zinc-950 space-y-6">
                
                {/* Brand Color Picker */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-3">
                    Active CMS Primary Brand Color Accent
                  </label>
                  <div className="grid grid-cols-5 gap-3">
                    {(['rose', 'indigo', 'emerald', 'violet', 'amber'] as const).map((color) => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setGeneralSettings({ ...generalSettings, primaryColor: color })}
                        id={`theme-select-${color}`}
                        className={`rounded-xl border p-4 text-center transition-all flex flex-col items-center gap-2 capitalize font-bold ${
                          generalSettings.primaryColor === color
                            ? 'border-gray-900 ring-2 ring-rose-500/10 bg-gray-50/50 dark:border-zinc-50 dark:bg-zinc-900/30'
                            : 'border-gray-200 hover:bg-gray-50 dark:border-zinc-850 dark:hover:bg-zinc-900/40'
                        }`}
                      >
                        <span className={`h-6 w-6 rounded-full bg-${COLOR_THEMES[color].primary}`}></span>
                        <span className="text-[10px] text-gray-500 dark:text-zinc-400">{color}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="h-px bg-gray-100 dark:bg-zinc-900"></div>

                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 dark:text-zinc-500">
                  Contact Metadata Records
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Public Site Display Name</label>
                    <input
                      type="text"
                      value={generalSettings.siteName}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, siteName: e.target.value })}
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm bg-transparent text-gray-800 dark:border-zinc-800 dark:text-zinc-200 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Contact Email Address</label>
                    <input
                      type="email"
                      value={generalSettings.contactEmail}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, contactEmail: e.target.value })}
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm bg-transparent text-gray-800 dark:border-zinc-800 dark:text-zinc-200 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Corporate Hotline</label>
                    <input
                      type="text"
                      value={generalSettings.contactPhone}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, contactPhone: e.target.value })}
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm bg-transparent text-gray-800 dark:border-zinc-800 dark:text-zinc-200 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Physical Corporate Headquarters</label>
                    <input
                      type="text"
                      value={generalSettings.contactAddress}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, contactAddress: e.target.value })}
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm bg-transparent text-gray-800 dark:border-zinc-800 dark:text-zinc-200 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="h-px bg-gray-100 dark:bg-zinc-900"></div>

                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 dark:text-zinc-500">
                  Global SEO Configurations
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Search Meta Title Tag</label>
                    <input
                      type="text"
                      value={generalSettings.seoTitle}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, seoTitle: e.target.value })}
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm bg-transparent text-gray-800 dark:border-zinc-800 dark:text-zinc-200 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Search Meta Description claim</label>
                    <textarea
                      rows={2}
                      value={generalSettings.seoDescription}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, seoDescription: e.target.value })}
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm bg-transparent text-gray-800 dark:border-zinc-800 dark:text-zinc-200 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 dark:border-zinc-900 flex justify-end">
                  <button
                    onClick={handleSaveSettings}
                    id="save-settings-cms-btn"
                    className="flex items-center gap-1.5 rounded-xl bg-rose-500 px-6 py-3 text-xs font-bold text-white hover:bg-rose-600 shadow-md shadow-rose-500/10 transition-all"
                  >
                    <Check className="h-4 w-4" />
                    Apply Brand Settings
                  </button>
                </div>

              </div>
            </div>
          )}

          {/* TAB 5: ADVERTISEMENT PLACEMENT CMS */}
          {activeTab === 'ads' && (
            <div className="space-y-6 max-w-3xl">
              <div>
                <h1 className="text-2xl font-black text-gray-900 dark:text-zinc-50">
                  Sponsorships & Banner Ads CMS
                </h1>
                <p className="text-xs text-gray-400 dark:text-zinc-500">
                  Enable, disable, or modify Google AdSense tags, corporate affiliate campaigns, and custom banner slots.
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-zinc-900 dark:bg-zinc-950 space-y-6">
                
                {/* Header Ad Panel Block */}
                <div className="p-5 rounded-xl border border-gray-150 bg-gray-50/50 dark:border-zinc-900 dark:bg-zinc-900/20 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-zinc-300">
                        Top Header Banner Advertisement (728x90)
                      </h3>
                      <p className="text-[10px] text-gray-400 dark:text-zinc-500">Renders directly on top of the converter options workspace.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={adSettings.headerEnabled}
                        onChange={(e) => setAdSettings({ ...adSettings, headerEnabled: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-rose-500 dark:bg-zinc-800"></div>
                    </label>
                  </div>

                  {adSettings.headerEnabled && (
                    <textarea
                      rows={3}
                      placeholder="Paste HTML Code or Banner Link here..."
                      value={adSettings.headerHtml}
                      onChange={(e) => setAdSettings({ ...adSettings, headerHtml: e.target.value })}
                      className="w-full rounded-lg border border-gray-200 bg-white p-3 text-xs dark:border-zinc-800 dark:bg-zinc-950 focus:outline-hidden font-mono"
                    />
                  )}
                </div>

                {/* Sidebar Ad Block */}
                <div className="p-5 rounded-xl border border-gray-150 bg-gray-50/50 dark:border-zinc-900 dark:bg-zinc-900/20 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-zinc-300">
                        Lower Footer Placement Slot (Fluid)
                      </h3>
                      <p className="text-[10px] text-gray-400 dark:text-zinc-500">Renders aligned right above the copyright statements.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={adSettings.footerEnabled}
                        onChange={(e) => setAdSettings({ ...adSettings, footerEnabled: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-rose-500 dark:bg-zinc-800"></div>
                    </label>
                  </div>

                  {adSettings.footerEnabled && (
                    <textarea
                      rows={3}
                      placeholder="Paste HTML Code or affiliate widget banner tags..."
                      value={adSettings.footerHtml}
                      onChange={(e) => setAdSettings({ ...adSettings, footerHtml: e.target.value })}
                      className="w-full rounded-lg border border-gray-200 bg-white p-3 text-xs dark:border-zinc-800 dark:bg-zinc-950 focus:outline-hidden font-mono"
                    />
                  )}
                </div>

                <div className="pt-4 border-t border-gray-100 dark:border-zinc-900 flex justify-end">
                  <button
                    onClick={handleSaveAds}
                    id="save-ads-cms-btn"
                    className="flex items-center gap-1.5 rounded-xl bg-rose-500 px-6 py-3 text-xs font-bold text-white hover:bg-rose-600 shadow-md shadow-rose-500/10 transition-all"
                  >
                    <Check className="h-4 w-4" />
                    Save & Update Ad Slates
                  </button>
                </div>

              </div>
            </div>
          )}

          {/* TAB 6: INBOX INQUIRIES & CONTACTS */}
          {activeTab === 'messages' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-black text-gray-900 dark:text-zinc-50">
                  Public Inquiries Inbox
                </h1>
                <p className="text-xs text-gray-400 dark:text-zinc-500">
                  Read user inquiries, feedback submissions, and newsletters subscriptions gathered locally.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {/* Messages list */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="relative max-w-md shadow-xs">
                    <Search className="absolute top-3 left-3.5 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search messages by name or email..."
                      value={messageSearch}
                      onChange={(e) => setMessageSearch(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 pl-10 pr-4 py-2.5 text-xs bg-transparent text-gray-800 dark:border-zinc-850 dark:text-zinc-200 focus:outline-hidden focus:border-rose-500"
                    />
                  </div>

                  {filteredMessages.length === 0 ? (
                    <div className="rounded-2xl border border-gray-150 bg-white p-12 text-center dark:border-zinc-900 dark:bg-zinc-950">
                      <Mail className="h-8 w-8 text-gray-300 mx-auto" />
                      <p className="mt-4 text-xs font-semibold text-gray-400 dark:text-zinc-500">
                        No inquiries found matching that query.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {filteredMessages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`rounded-2xl border p-5 bg-white transition-all dark:bg-zinc-950 ${
                            !msg.read
                              ? 'border-rose-200 ring-2 ring-rose-500/5 dark:border-rose-950'
                              : 'border-gray-200 dark:border-zinc-900'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-xs text-gray-800 dark:text-zinc-200">
                                  {msg.name}
                                </span>
                                <span className="text-[10px] text-gray-400">
                                  ({msg.email})
                                </span>
                              </div>
                              <h3 className="mt-1 text-xs font-bold text-gray-900 dark:text-zinc-50">
                                Subject: {msg.subject}
                              </h3>
                            </div>

                            <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-medium">
                              {new Date(msg.timestamp).toLocaleDateString()}
                            </div>
                          </div>

                          <p className="mt-3.5 text-xs text-gray-500 dark:text-zinc-400 leading-relaxed border-l-2 border-gray-100 pl-3 dark:border-zinc-800">
                            {msg.message}
                          </p>

                          {msg.replied && msg.replyText && (
                            <div className="mt-4 rounded-xl bg-gray-50 p-3.5 text-xs dark:bg-zinc-900/40 border border-gray-100 dark:border-zinc-900">
                              <span className="font-bold text-[10px] text-emerald-500 uppercase tracking-wider block mb-1">
                                Administrator Response Outgoing:
                              </span>
                              <p className="text-gray-500 dark:text-zinc-400 italic">
                                "{msg.replyText}"
                              </p>
                            </div>
                          )}

                          <div className="mt-5 border-t border-gray-100 pt-3.5 dark:border-zinc-900 flex items-center justify-between">
                            <span className="flex items-center gap-1.5 text-[10px] font-bold">
                              {msg.replied ? (
                                <span className="text-emerald-500">✓ Replied</span>
                              ) : msg.read ? (
                                <span className="text-gray-400">Seen</span>
                              ) : (
                                <span className="text-rose-500 animate-pulse">● Unread New Inquiry</span>
                              )}
                            </span>

                            <div className="flex items-center gap-2">
                              {!msg.read && (
                                <button
                                  onClick={() => handleMarkAsRead(msg.id)}
                                  className="rounded-lg border border-gray-200 px-3 py-1.5 text-[10px] font-bold text-gray-600 hover:bg-gray-50 dark:border-zinc-850 dark:text-zinc-400"
                                >
                                  Mark Read
                                </button>
                              )}
                              {!msg.replied && (
                                <button
                                  onClick={() => {
                                    setActiveReplyMessage(msg);
                                    setReplyText('');
                                  }}
                                  className="rounded-lg bg-gray-900 px-3 py-1.5 text-[10px] font-bold text-white hover:bg-gray-800 dark:bg-zinc-50 dark:text-zinc-950"
                                >
                                  Formulate Reply
                                </button>
                              )}
                              <button
                                onClick={() => handleDeleteMessage(msg.id)}
                                className="rounded-lg text-gray-400 hover:text-rose-500 hover:bg-rose-50 p-1.5"
                                title="Remove Message"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Newsletter subscribers & active campaign panel */}
                <div className="space-y-6 lg:col-span-1">
                  <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-zinc-900 dark:bg-zinc-950">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-4">
                      Newsletter Subscribers ({config.subscribers.length})
                    </h3>

                    <div className="max-h-60 overflow-y-auto space-y-2 pr-1 scrollbar-thin">
                      {config.subscribers.map((email, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between rounded-lg bg-gray-50 p-2.5 text-xs font-semibold dark:bg-zinc-900/30 border border-gray-100 dark:border-zinc-900"
                        >
                          <span className="truncate pr-2">{email}</span>
                          <span className="text-[9px] font-bold text-emerald-500">Verified</span>
                        </div>
                      ))}
                    </div>

                    <div className="h-px bg-gray-100 my-4 dark:bg-zinc-900"></div>
                    
                    <button
                      onClick={() => triggerToast('CSV list of subscribers compiled and downloaded.')}
                      className="w-full text-center rounded-xl border border-gray-200 py-3 text-xs font-bold text-gray-600 hover:bg-gray-50 dark:border-zinc-850 dark:text-zinc-400"
                    >
                      Export Subscriber List (.CSV)
                    </button>
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>
      </main>

      {/* Admin Reply Composer Dialog Modal */}
      {activeReplyMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/70 backdrop-blur-xs">
          <form onSubmit={handleSendReply} className="w-full max-w-lg rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl dark:border-zinc-900 dark:bg-zinc-950 space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3 dark:border-zinc-900">
              <span className="text-sm font-bold text-gray-850 dark:text-zinc-200">
                Draft Response to: {activeReplyMessage.name}
              </span>
              <button
                type="button"
                onClick={() => setActiveReplyMessage(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="rounded-xl bg-gray-50 p-4 text-xs dark:bg-zinc-900/40 border border-gray-100 dark:border-zinc-900">
              <span className="font-bold text-gray-400">Incoming Message:</span>
              <p className="mt-1 text-gray-500 dark:text-zinc-400 italic">
                "{activeReplyMessage.message}"
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 mb-1.5 uppercase">Administrator Response Message</label>
              <textarea
                rows={5}
                required
                placeholder="Type reply message..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-xs bg-transparent text-gray-800 dark:border-zinc-800 dark:text-zinc-200 focus:outline-hidden"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setActiveReplyMessage(null)}
                className="rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-semibold text-gray-500"
              >
                Discard Response
              </button>
              <button
                type="submit"
                className="flex items-center gap-1.5 rounded-xl bg-rose-500 px-5 py-2.5 text-xs font-bold text-white hover:bg-rose-600"
              >
                <Send className="h-3.5 w-3.5" />
                Dispatch Response
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Admin Panel Floating Toast Confirmation */}
      {adminToast && (
        <div className="fixed bottom-6 right-6 z-[60] flex items-center gap-2 rounded-2xl bg-gray-900 text-white px-5 py-3.5 text-xs font-bold shadow-2xl dark:bg-zinc-50 dark:text-zinc-950">
          <CheckCircle className="h-4 w-4 text-emerald-500" />
          <span>{adminToast}</span>
        </div>
      )}

    </div>
  );
}
