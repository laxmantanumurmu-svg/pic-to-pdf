import { motion } from 'motion/react';
import { FileDown, ShieldCheck, Zap, RotateCw, LayoutGrid, Image as ImageIcon, Sparkles, Smartphone, Laptop } from 'lucide-react';
import { CmsConfig } from '../types';

interface HeroProps {
  onStartConverting: () => void;
  config: CmsConfig;
  primaryBgClass?: string;
  primaryBgHoverClass?: string;
  primaryTextClass?: string;
  bgLightClass?: string;
}

const ICON_MAP: Record<string, any> = {
  ShieldCheck,
  Zap,
  RotateCw,
  LayoutGrid,
  ImageIcon,
  Sparkles,
  Smartphone,
  Laptop
};

export default function Hero({
  onStartConverting,
  config,
  primaryBgClass = 'bg-rose-500',
  primaryBgHoverClass = 'hover:bg-rose-600',
  primaryTextClass = 'text-rose-500',
  bgLightClass = 'bg-rose-50'
}: HeroProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const steps = [
    {
      num: '01',
      title: 'Upload Images',
      desc: 'Drag & drop or select JPG, PNG, or WEBP photos from your device. All files stay securely on your browser.',
    },
    {
      num: '02',
      title: 'Reorder & Edit',
      desc: 'Drag to reorder pages, rotate individual photos, and fine-tune margins, orientation, and size configurations.',
    },
    {
      num: '03',
      title: 'Instant Download',
      desc: 'Click convert. Our high-performance canvas engine generates the PDF locally. Download with a single click.',
    },
  ];

  return (
    <div className="relative overflow-hidden bg-gray-50/50 transition-colors duration-300 dark:bg-zinc-950/40">
      {/* Decorative Grid Pattern Background */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)]"></div>

      {/* Hero Section */}
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-24 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className={`inline-flex items-center gap-1.5 rounded-full ${bgLightClass} px-3 py-1.5 text-xs font-semibold ${primaryTextClass} dark:bg-rose-950/30 dark:text-rose-400`}>
            <span className="flex h-2 w-2 rounded-full bg-rose-500 animate-pulse"></span>
            Private • Serverless • Offline-Ready
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="mt-6 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl dark:text-zinc-50"
          >
            {config.hero.title.split(' With ')[0] || 'Convert Images to PDF'}
            <span className={`block bg-gradient-to-r from-rose-500 via-orange-500 to-amber-500 bg-clip-text text-transparent`}>
              {config.hero.title.split(' With ')[1] ? `With ${config.hero.title.split(' With ')[1]}` : 'With 100% Privacy'}
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="mx-auto mt-6 max-w-2xl text-sm sm:text-base text-gray-500 dark:text-zinc-400"
          >
            {config.hero.subtitle}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onStartConverting}
              id="hero-start-btn"
              className={`group flex items-center gap-2 rounded-xl ${primaryBgClass} ${primaryBgHoverClass} px-6 py-3.5 text-base font-semibold text-white shadow-lg transition-all active:scale-[0.98]`}
            >
              <FileDown className="h-5 w-5" />
              {config.hero.ctaText}
            </button>
            <a
              href="#how-it-works"
              className="flex items-center gap-2 rounded-xl bg-white border border-gray-200 px-6 py-3.5 text-base font-semibold text-gray-700 hover:bg-gray-50 transition-colors dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              See How It Works
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* How It Works Section */}
      <section id="how-it-works" className="border-t border-b border-gray-200 bg-white py-20 dark:border-zinc-800/80 dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-zinc-50">
              Three Steps to Perfect PDF
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-gray-500 dark:text-zinc-400">
              Our streamlined workspace makes document conversion instant, responsive, and stress-free.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="relative rounded-2xl border border-gray-100 bg-gray-50/50 p-8 transition-colors dark:border-zinc-900 dark:bg-zinc-900/30"
              >
                <div className="absolute top-4 right-6 text-4xl font-black text-gray-200 dark:text-zinc-800/60">
                  {step.num}
                </div>
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${bgLightClass} ${primaryTextClass} dark:bg-rose-950/40 dark:text-rose-400`}>
                  {idx === 0 ? <ImageIcon className="h-5.5 w-5.5" /> : idx === 1 ? <RotateCw className="h-5.5 w-5.5" /> : <FileDown className="h-5.5 w-5.5" />}
                </div>
                <h3 className="mt-6 text-xl font-semibold text-gray-900 dark:text-zinc-100">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm text-gray-500 leading-relaxed dark:text-zinc-400">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-zinc-50">
              Premium SaaS Features
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-gray-500 dark:text-zinc-400">
              Engineered with advanced processing, security, and document controls.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {config.features.map((feat, idx) => {
              const DynamicIconComponent = ICON_MAP[feat.iconName] || ShieldCheck;
              return (
                <div
                  key={idx}
                  className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-xs hover:shadow-md transition-all duration-300 dark:border-zinc-900 dark:bg-zinc-950 dark:shadow-none"
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${bgLightClass} ${primaryTextClass} dark:bg-zinc-900`}>
                    <DynamicIconComponent className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-gray-900 dark:text-zinc-100">
                    {feat.title}
                  </h3>
                  <p className="mt-2.5 text-xs text-gray-500 leading-relaxed dark:text-zinc-400">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
