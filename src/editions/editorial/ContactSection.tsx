import React, { useState } from 'react';
import { Copy, Check, ArrowUpRight, Mail, Phone } from 'lucide-react';
import { profileData } from '../../data/profile';
import { Magnetic, PopOut } from '../../components/motion/PopOut';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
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
      const response = await fetch('https://formspree.io/f/xvgzbepv', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setFormStatus('error');
      }
    } catch {
      setFormStatus('error');
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 px-5 sm:px-8 max-w-7xl mx-auto border-t border-rule"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left 6 Cols: Editorial Call to Action */}
        <PopOut distance={34} scaleFrom={0.93} className="lg:col-span-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-vermilion font-semibold mb-4">
            05 / Contact
          </div>

          <h2 className="font-editorial text-5xl sm:text-6xl md:text-7xl leading-[0.95] text-ink tracking-tight mb-6">
            Let&rsquo;s build something <span className="italic text-vermilion">reliable.</span>
          </h2>

          <p className="text-base text-graphite leading-relaxed max-w-lg mb-10">
            Open to conversations with engineering leads, founders, and recruiters regarding AI pipelines, data transformation engineering, local-first RAG, or technical collaborations.
          </p>

          {/* Direct Contact Ledger */}
          <dl className="border-t border-b border-rule divide-y divide-rule">
            <div className="py-4 flex flex-wrap items-center justify-between gap-3">
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted flex items-center gap-2">
                <Mail className="w-3.5 h-3.5" />
                <span>Email</span>
              </dt>
              <dd className="flex items-center gap-3">
                <a
                  href={`mailto:${profileData.email}?subject=Hello%20Pratham%20Tailor`}
                  className="font-mono text-sm text-ink hover:text-vermilion underline underline-offset-4 decoration-rule hover:decoration-vermilion transition-colors break-all"
                >
                  {profileData.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 px-2.5 py-1 border border-rule hover:border-ink text-[10px] font-mono uppercase tracking-[0.08em] text-graphite hover:text-ink transition-colors"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-forest" />
                      <span className="text-forest">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </dd>
            </div>

            {profileData.phone && (
              <div className="py-4 flex flex-wrap items-center justify-between gap-3">
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5" />
                  <span>Phone</span>
                </dt>
                <dd>
                  <a
                    href={`tel:${profileData.phone}`}
                    className="font-mono text-sm text-ink hover:text-vermilion transition-colors tabular-nums"
                  >
                    {profileData.phone}
                  </a>
                </dd>
              </div>
            )}

            <div className="py-4 flex flex-wrap items-center justify-between gap-3">
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                Profiles
              </dt>
              <dd className="flex items-center gap-5 font-mono text-xs uppercase tracking-[0.08em]">
                <a
                  href={profileData.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink hover:text-vermilion transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={profileData.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink hover:text-vermilion transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </dd>
            </div>
          </dl>
        </PopOut>

        {/* Right 6 Cols: Minimal Hairline Form */}
        <PopOut delay={0.1} distance={42} scaleFrom={0.91} tiltIn className="lg:col-span-6 bg-sheet border border-rule p-6 sm:p-8">
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-rule">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink font-semibold">
              Direct Note
            </h3>
            <span className="font-mono text-[10px] text-muted uppercase tracking-[0.08em]">
              Typical reply &lt; 12h
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-2"
                >
                  Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Jane Doe"
                  className="w-full py-2.5 bg-transparent border-b border-rule focus:border-ink text-sm text-ink placeholder-muted/60 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-2"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="jane@company.com"
                  className="w-full py-2.5 bg-transparent border-b border-rule focus:border-ink text-sm text-ink placeholder-muted/60 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-2"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="AI Pipeline Role / LocalPDFRAG Inquiry"
                className="w-full py-2.5 bg-transparent border-b border-rule focus:border-ink text-sm text-ink placeholder-muted/60 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-2"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Share a quick overview of what you'd like to discuss..."
                className="w-full py-2.5 bg-transparent border-b border-rule focus:border-ink text-sm text-ink placeholder-muted/60 focus:outline-none transition-colors resize-y"
              />
            </div>

            {formStatus === 'success' && (
              <div className="p-3 border border-forest/40 bg-forest-tint text-forest text-xs font-mono">
                Message sent successfully. I will respond shortly.
              </div>
            )}

            {formStatus === 'error' && (
              <div className="p-3 border border-vermilion/40 bg-vermilion-tint text-vermilion text-xs font-mono">
                Form submission failed — please email{' '}
                <a href={`mailto:${profileData.email}`} className="underline">
                  {profileData.email}
                </a>{' '}
                directly.
              </div>
            )}

            <Magnetic>
              <button
                type="submit"
                disabled={formStatus === 'submitting'}
                className="w-full sm:w-auto px-8 py-3 bg-ink text-paper hover:bg-vermilion disabled:opacity-50 font-mono text-xs uppercase tracking-[0.12em] transition-colors"
              >
                {formStatus === 'submitting' ? 'Sending...' : 'Send Message →'}
              </button>
            </Magnetic>
          </form>
        </PopOut>
      </div>
    </section>
  );
};
