import React, { useState } from 'react';
import { Mail, Copy, Check, Send, Github, Linkedin, MessageSquare, ArrowUpRight, Phone } from 'lucide-react';
import { profileData } from '../data/profile';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');

    try {
      // Direct Formspree or lightweight endpoint submission
      const response = await fetch('https://formspree.io/f/xvgzbepv', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setFormStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        // Graceful fallback to mailto if endpoint is not registered yet
        setFormStatus('error');
      }
    } catch {
      setFormStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 px-6 sm:px-8 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="mb-12 pb-6 border-b border-white/[0.08]">
        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-wider mb-2">
          <MessageSquare className="w-4 h-4" />
          <span>04 / Get In Touch</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Frictionless Contact
        </h2>
        <p className="text-sm sm:text-base text-slate-400 mt-1 max-w-xl">
          Recruiters, founders, and engineering leaders: reach out directly for full-time AI/ML roles, system design discussions, or technical collaboration.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        {/* Left Column: Direct Action Bento Cards (3 cols) */}
        <div className="lg:col-span-2 space-y-4">
          {/* Quick Copy Card */}
          <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] hover:border-emerald-500/30 transition-all">
            <div className="text-xs font-mono text-slate-400 mb-2">
              Primary Direct Channel
            </div>
            <div className="text-base sm:text-lg font-mono font-semibold text-white break-all mb-4">
              {profileData.email}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={handleCopyEmail}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-200 border border-white/[0.1] text-xs font-semibold transition-all"
                aria-label="Copy email address to clipboard"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-slate-300" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${profileData.email}?subject=Opportunity%20Discussion%20-%20Pratham%20Tailor`}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 text-black hover:bg-emerald-400 text-xs font-semibold transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>Open Mail Client</span>
              </a>
            </div>
          </div>

          {/* Direct Phone / WhatsApp Option */}
          {profileData.phone && (
            <div className="glass-panel p-4 rounded-xl border border-white/[0.08] flex items-center justify-between">
              <div>
                <div className="text-[11px] font-mono text-slate-400">Direct Phone / WhatsApp</div>
                <div className="text-sm font-mono font-semibold text-white">{profileData.phone}</div>
              </div>
              <a
                href={`tel:${profileData.phone}`}
                className="px-3.5 py-1.5 rounded-lg bg-white/[0.05] hover:bg-emerald-500/20 text-slate-200 hover:text-emerald-300 border border-white/[0.1] text-xs font-semibold transition-all flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span>Call</span>
              </a>
            </div>
          )}

          {/* Social Channels Bento */}
          <div className="grid grid-cols-2 gap-3">
            <a
              href={profileData.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel p-4 rounded-xl border border-white/[0.08] hover:border-cyan-500/30 transition-all group flex flex-col justify-between"
              aria-label="LinkedIn Profile"
            >
              <div className="flex items-center justify-between mb-3">
                <Linkedin className="w-5 h-5 text-cyan-400" />
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
              <div>
                <div className="text-xs font-bold text-white">LinkedIn</div>
                <div className="text-[11px] text-slate-400">Professional network</div>
              </div>
            </a>

            <a
              href={profileData.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel p-4 rounded-xl border border-white/[0.08] hover:border-emerald-500/30 transition-all group flex flex-col justify-between"
              aria-label="GitHub Profile"
            >
              <div className="flex items-center justify-between mb-3">
                <Github className="w-5 h-5 text-slate-200" />
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
              <div>
                <div className="text-xs font-bold text-white">GitHub</div>
                <div className="text-[11px] text-slate-400">Code repositories</div>
              </div>
            </a>
          </div>

          {/* Response Promise */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.05] text-xs text-slate-400 leading-relaxed">
            <span className="text-emerald-400 font-semibold">Response Time:</span> Typically within 12 hours. Feel free to include role details, project scope, or technical questions.
          </div>
        </div>

        {/* Right Column: Lightweight Serverless Contact Form (3 cols) */}
        <div className="lg:col-span-3 glass-panel p-6 sm:p-8 rounded-2xl border border-white/[0.08]">
          <h3 className="text-lg font-bold text-white tracking-tight mb-2">
            Send a Direct Message
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mb-6">
            Leave your contact details and message below.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-mono text-slate-300 mb-1.5">
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Jane Doe"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/[0.1] text-slate-100 placeholder-slate-500 text-sm focus:border-emerald-500 focus:bg-black/60 transition-all"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-mono text-slate-300 mb-1.5">
                  Your Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="jane@company.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/[0.1] text-slate-100 placeholder-slate-500 text-sm focus:border-emerald-500 focus:bg-black/60 transition-all"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-mono text-slate-300 mb-1.5">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="e.g. AI Engineering Opportunity / Case Study Inquiry"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/[0.1] text-slate-100 placeholder-slate-500 text-sm focus:border-emerald-500 focus:bg-black/60 transition-all"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-mono text-slate-300 mb-1.5">
                Message *
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Hi Pratham, we came across your work on PDF RAG Copilot and would like to discuss..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/[0.1] text-slate-100 placeholder-slate-500 text-sm focus:border-emerald-500 focus:bg-black/60 transition-all resize-y"
              />
            </div>

            {formStatus === 'success' && (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Message received! Thank you, I will reply shortly.</span>
              </div>
            )}

            {formStatus === 'error' && (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs">
                <span>Direct transmission failed. Please reach me directly at </span>
                <a href={`mailto:${profileData.email}`} className="underline font-mono">
                  {profileData.email}
                </a>
              </div>
            )}

            <button
              type="submit"
              disabled={formStatus === 'submitting'}
              className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-black font-semibold text-sm transition-all shadow-glow flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>{formStatus === 'submitting' ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
