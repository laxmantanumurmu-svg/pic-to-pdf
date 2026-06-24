import { useState } from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { CmsFaq } from '../types';

interface FaqItemProps {
  key?: string;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  primaryColor?: string;
}

function FaqItem({ question, answer, isOpen, onToggle, primaryColor = 'text-rose-500' }: FaqItemProps) {
  return (
    <div className="border-b border-gray-150 py-4 dark:border-zinc-800">
      <button
        onClick={onToggle}
        className={`flex w-full items-center justify-between text-left font-semibold text-gray-800 dark:text-zinc-200 transition-colors ${
          isOpen ? primaryColor : 'hover:text-rose-500 dark:hover:text-rose-400'
        }`}
      >
        <span>{question}</span>
        <ChevronDown
          className={`h-4 w-4 text-gray-400 dark:text-zinc-500 transition-transform duration-300 ${
            isOpen ? `rotate-180 ${primaryColor}` : ''
          }`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100 mt-2.5' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="text-xs sm:text-sm text-gray-500 leading-relaxed dark:text-zinc-400">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

interface FaqSectionProps {
  faqs: CmsFaq[];
  primaryTextColorClass?: string;
  bgLightColorClass?: string;
}

export default function FaqSection({ faqs, primaryTextColorClass = 'text-rose-500', bgLightColorClass = 'bg-rose-50' }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-20 dark:bg-zinc-950 border-t border-gray-150 dark:border-zinc-900/60">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${bgLightColorClass} ${primaryTextColorClass}`}>
            <HelpCircle className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-zinc-50">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-2 text-sm text-gray-500 dark:text-zinc-400">
            Quick answers to common questions about security, formats, and layout sizing.
          </p>
        </div>

        <div className="mt-12 rounded-2xl border border-gray-100 bg-gray-50/30 p-6 sm:p-8 dark:border-zinc-900 dark:bg-zinc-900/10">
          {faqs.map((faq, idx) => (
            <FaqItem
              key={faq.id}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === idx}
              onToggle={() => setOpenIndex(openIndex === idx ? null : idx)}
              primaryColor={primaryTextColorClass}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

