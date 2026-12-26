import React, { useState } from 'react';
import { Copy, Check, ArrowUpRight, FileDown } from 'lucide-react';
import { profileData } from '../data/profile';
import { PopOut } from './motion/PopOut';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const copy = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const r = await fetch('https://formspree.io/f/xvgzbepv', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (r.ok) {
        setStatus('sent');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-16 px-4 sm:px-8 max-w-7xl mx-auto">
      <PopOut distance={36} scaleFrom={0.94} tiltIn>
        {/* Heavy border & offset shadow for emphasis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 border-2 border-pitch bp-shadow overflow-hidden">
          {/* Left Cobalt Panel */}
          <div className="bg-cobalt text-white p-7 sm:p-10 lg:border-r-2 border-b-2 lg:border-b-0 border-pitch flex flex-col justify-between gap-8">
            <div>
              <p className="inline-block px-2.5 py-1 bg-pitch text-white font-mono text-xs font-bold uppercase mb-5">
                05 · Contact
              </p>
              <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase leading-[0.98] tracking-tight mb-4">
                Get in touch
              </h2>
              <p className="text-sm sm:text-base text-white/95 leading-relaxed max-w-md">
                Reach out for AI pipeline roles, data transformation projects, or questions about any project listed here.
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-white text-pitch border-2 border-pitch p-3.5 flex items-center justify-between gap-2">
                <a
                  href={profileData.socialLinks.email}
                  className="font-mono text-xs sm:text-sm font-bold truncate hover:text-cobalt underline underline-offset-4"
                >
                  {profileData.email}
                </a>
                <button
                  type="button"
                  onClick={copy}
                  aria-label="Copy email address"
                  className="shrink-0 px-3 py-1.5 bg-pitch text-white font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5 hover:bg-cobalt transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap gap-3 font-mono text-xs font-bold uppercase">
                <a
                  href={profileData.socialLinks.resume}
                  download="Pratham-Tailor-Resume.pdf"
                  className="px-3.5 py-2 bg-white text-pitch border-2 border-pitch inline-flex items-center gap-1.5 hover:bg-pitch hover:text-white transition-colors"
                >
                  <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Résumé</span>
                </a>
                <a
                  href={profileData.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 bg-white text-pitch border-2 border-pitch inline-flex items-center gap-1 hover:bg-pitch hover:text-white transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={profileData.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 bg-white text-pitch border-2 border-pitch inline-flex items-center gap-1 hover:bg-pitch hover:text-white transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right White Form */}
          <form onSubmit={submit} className="bg-white p-7 sm:p-10 space-y-5" aria-label="Contact form">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-pitch pb-3 border-b-2 border-pitch">
              Send a message
            </h3>

            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-xs font-bold uppercase text-pitch mb-1.5"
              >
                Name *
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Your full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 border-2 border-pitch bg-blueprint/35 text-sm text-pitch placeholder-pitch/65 focus:bg-white focus:border-cobalt focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-xs font-bold uppercase text-pitch mb-1.5"
              >
                Email *
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 border-2 border-pitch bg-blueprint/35 text-sm text-pitch placeholder-pitch/65 focus:bg-white focus:border-cobalt focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs font-bold uppercase text-pitch mb-1.5"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                placeholder="Write a brief note about your role or project."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 border-2 border-pitch bg-blueprint/35 text-sm text-pitch placeholder-pitch/65 focus:bg-white focus:border-cobalt focus:outline-none resize-y"
              />
            </div>

            {/* Live accessible status feedback */}
            <div role="status" aria-live="polite" className="min-h-[20px]">
              {status === 'sending' && (
                <p className="p-3 border-2 border-pitch bg-blueprint font-mono text-xs font-bold text-pitch">
                  Sending your message…
                </p>
              )}
              {status === 'sent' && (
                <p className="p-3 border-2 border-mint bg-[#E7F5EF] font-mono text-xs font-bold text-mint">
                  Message sent. Thanks for reaching out — I&rsquo;ll reply soon.
                </p>
              )}
              {status === 'error' && (
                <p className="p-3 border-2 border-cobalt bg-cobalt/10 font-mono text-xs font-bold text-pitch">
                  Could not send message. Please email{' '}
                  <a
                    href={profileData.socialLinks.email}
                    className="text-cobalt underline underline-offset-2"
                  >
                    {profileData.email}
                  </a>{' '}
                  directly.
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full py-3.5 bg-pitch text-white border-2 border-pitch bp-shadow-sm bp-press hover:bg-cobalt disabled:opacity-60 font-mono text-xs font-bold uppercase tracking-wider"
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
          </form>
        </div>
      </PopOut>
    </section>
  );
};
