import { Sun, Moon, FileText, ChevronRight } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  onNavigateToConverter: () => void;
}

export default function Navbar({ darkMode, toggleDarkMode, onNavigateToConverter }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200/80 bg-white/80 backdrop-blur-md transition-colors duration-300 dark:border-zinc-800/80 dark:bg-zinc-950/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-rose-500 to-amber-500 text-white shadow-md shadow-rose-500/10 dark:shadow-none">
            <FileText className="h-5.5 w-5.5" />
          </div>
          <div>
            <span className="bg-gradient-to-r from-rose-500 via-orange-500 to-amber-500 bg-clip-text text-xl font-bold tracking-tight text-transparent">
              PicToPDF
            </span>
            <span className="hidden text-[10px] font-semibold uppercase tracking-wider text-gray-400 dark:text-zinc-500 sm:block">
              Free Web Tool
            </span>
          </div>
        </div>

        {/* Navigation Items & Utilities */}
        <div className="flex items-center gap-4">
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600 dark:text-zinc-300">
            <a href="#features" className="hover:text-rose-500 dark:hover:text-rose-400 transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-rose-500 dark:hover:text-rose-400 transition-colors">
              How It Works
            </a>
            <a href="#faq" className="hover:text-rose-500 dark:hover:text-rose-400 transition-colors">
              FAQ
            </a>
          </nav>

          <div className="h-4 w-px bg-gray-200 dark:bg-zinc-800 hidden md:block"></div>

          {/* Toggle Theme Button */}
          <button
            onClick={toggleDarkMode}
            id="theme-toggle-btn"
            className="rounded-xl p-2.5 text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          {/* Action Call */}
          <button
            onClick={onNavigateToConverter}
            id="nav-cta-btn"
            className="flex items-center gap-1.5 rounded-xl bg-gray-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800 transition-all active:scale-[0.98] dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            Convert Now
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
