import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, User, Globe, MessageSquare } from 'lucide-react';

interface ContactNewsletterProps {
  onAddMessage: (msg: { name: string; email: string; subject: string; message: string }) => void;
  onAddSubscriber: (email: string) => void;
  primaryBgClass?: string;
  primaryBgHoverClass?: string;
  primaryTextClass?: string;
  bgLightClass?: string;
}

export default function ContactNewsletter({
  onAddMessage,
  onAddSubscriber,
  primaryBgClass = 'bg-rose-500',
  primaryBgHoverClass = 'hover:bg-rose-600',
  primaryTextClass = 'text-rose-500',
  bgLightClass = 'bg-rose-50'
}: ContactNewsletterProps) {
  // Contact States
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Newsletter States
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddMessage({
      name: contactName,
      email: contactEmail,
      subject: contactSubject,
      message: contactMessage,
    });
    setContactSubmitted(true);
    setTimeout(() => {
      setContactSubmitted(false);
      setContactName('');
      setContactEmail('');
      setContactSubject('');
      setContactMessage('');
    }, 4000);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddSubscriber(newsletterEmail);
    setNewsletterSubmitted(true);
    setTimeout(() => {
      setNewsletterSubmitted(false);
      setNewsletterEmail('');
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-zinc-950 border-t border-gray-150 dark:border-zinc-900/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Contact Form Column */}
          <div className="rounded-2xl border border-gray-150 bg-gray-50/40 p-6 sm:p-8 dark:border-zinc-900 dark:bg-zinc-900/10">
            <div className="mb-6">
              <div className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${bgLightClass} ${primaryTextClass}`}>
                <MessageSquare className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-zinc-50">
                Direct Inquiry Support
              </h3>
              <p className="text-xs text-gray-400 dark:text-zinc-500 mt-1">
                Have questions or feedback? Drop our support agents a secure local inquiry.
              </p>
            </div>

            {contactSubmitted ? (
              <div className="rounded-xl bg-emerald-50 border border-emerald-100 p-6 text-center dark:bg-emerald-950/20 dark:border-emerald-900">
                <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-500" />
                <h4 className="mt-3 text-sm font-bold text-gray-900 dark:text-zinc-100">
                  Inquiry Dispatched Successfully!
                </h4>
                <p className="mt-1 text-xs text-gray-500 dark:text-zinc-400 leading-relaxed">
                  Your inquiry was processed locally and appended to the Admin Panel. View it inside the CMS Inbox immediately!
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wide mb-1.5">
                      Your Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4.5 w-4.5 text-gray-400" />
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 py-2.5 text-xs text-gray-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 focus:outline-hidden focus:border-rose-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wide mb-1.5">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4.5 w-4.5 text-gray-400" />
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 py-2.5 text-xs text-gray-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 focus:outline-hidden focus:border-rose-500"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wide mb-1.5">
                    Subject Heading
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="E.g. Business Collaboration, Privacy inquiry"
                    value={contactSubject}
                    onChange={(e) => setContactSubject(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs text-gray-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 focus:outline-hidden focus:border-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wide mb-1.5">
                    Detailed Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Type your message details..."
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs text-gray-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 focus:outline-hidden focus:border-rose-500"
                  />
                </div>

                <button
                  type="submit"
                  id="submit-contact-btn"
                  className={`w-full flex items-center justify-center gap-2 rounded-xl ${primaryBgClass} ${primaryBgHoverClass} py-3 text-xs font-bold text-white shadow-md hover:shadow-lg transition-all`}
                >
                  <Send className="h-4 w-4" />
                  Dispatch Secure Message
                </button>
              </form>
            )}
          </div>

          {/* Newsletter Column */}
          <div className="space-y-8">
            <div className="rounded-2xl border border-gray-150 bg-gray-50/40 p-6 sm:p-8 dark:border-zinc-900 dark:bg-zinc-900/10">
              <div className="mb-6">
                <div className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${bgLightClass} ${primaryTextClass}`}>
                  <Globe className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-zinc-50">
                  Weekly SaaS Newsletter
                </h3>
                <p className="text-xs text-gray-400 dark:text-zinc-500 mt-1">
                  Stay updated on privacy standards, offline web tools, and new compression ratios.
                </p>
              </div>

              {newsletterSubmitted ? (
                <div className="rounded-xl bg-emerald-50 border border-emerald-100 p-6 text-center dark:bg-emerald-950/20 dark:border-emerald-900">
                  <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-500" />
                  <h4 className="mt-3 text-sm font-bold text-gray-900 dark:text-zinc-100">
                    Welcome to the Circle!
                  </h4>
                  <p className="mt-1 text-xs text-gray-500 dark:text-zinc-400">
                    Your subscription email has been added to the master newsletter record list. Export it inside the CMS!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wide mb-1.5">
                      Subscribe via Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4.5 w-4.5 text-gray-400" />
                      <input
                        type="email"
                        required
                        placeholder="subscriber@domain.com"
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        className="w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 py-2.5 text-xs text-gray-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 focus:outline-hidden focus:border-rose-500"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    id="submit-newsletter-btn"
                    className={`w-full flex items-center justify-center gap-2 rounded-xl ${primaryBgClass} ${primaryBgHoverClass} py-3 text-xs font-bold text-white shadow-md hover:shadow-lg transition-all`}
                  >
                    Subscribe Instantly
                  </button>
                </form>
              )}
            </div>

            {/* Privacy note */}
            <div className="p-6 rounded-2xl border border-gray-150 dark:border-zinc-900/80 bg-zinc-50/50 dark:bg-zinc-900/10">
              <span className="text-[10px] font-bold uppercase tracking-wider text-rose-500">Corporate Compliance Guarantee</span>
              <p className="mt-2 text-xs text-gray-500 dark:text-zinc-400 leading-relaxed">
                PicToPDF respects client data integrity. None of the database assets compiled are shared, sold, or distributed to advertising pools or third-party web trackers. Read our complete offline-first architecture log files.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
