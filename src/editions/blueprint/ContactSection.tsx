import React, { useState } from 'react';
import { Copy, Check, ArrowUpRight } from 'lucide-react';
import { profileData } from '../../data/profile';
import { PopOut } from '../../components/motion/PopOut';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'err'>('idle');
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
      } else setStatus('err');
    } catch {
      setStatus('err');
    }
  };

  return (
    <section id="contact" className="py-16 px-4 sm:px-8 max-w-7xl mx-auto">
      <PopOut distance={44} scaleFrom={0.92} tiltIn>
      <div className="grid grid-cols-1 lg:grid-cols-2 border-2 border-pitch bp-shadow overflow-hidden">
        {/* Bold Cobalt Poster Left */}
        <div className="bg-cobalt text-white p-8 sm:p-10 lg:border-r-2 border-b-2 lg:border-b-0 border-pitch flex flex-col justify-between">
          <div>
            <span className="inline-block px-2 py-1 bg-pitch text-white font-mono text-[10px] font-bold uppercase mb-5">
              SECTION 05 // DISPATCH
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-6xl uppercase leading-[0.95] tracking-tight mb-5">
              Let&rsquo;s build it right.
            </h2>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-md mb-8">
              Reach out directly for AI pipeline engineering, data transformation work, or LocalPDFRAG discussions.
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-white text-pitch border-2 border-pitch p-3.5 flex items-center justify-between gap-2">
              <span className="font-mono text-xs sm:text-sm font-bold truncate">{profileData.email}</span>
              <button
                type="button"
                onClick={copy}
                className="shrink-0 px-2.5 py-1 bg-pitch text-white font-mono text-[10px] font-bold uppercase inline-flex items-center gap-1"
              >
                {copied ? <><Check className="w-3 h-3" /> Copied</> : <><Copy className="w-3 h-3" /> Copy</>}
              </button>
            </div>
            <div className="flex gap-3 font-mono text-xs font-bold uppercase">
              <a href={profileData.socialLinks.github} target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 bg-white text-pitch border-2 border-pitch inline-flex items-center gap-1 hover:bg-pitch hover:text-white transition-colors">
                GitHub <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a href={profileData.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 bg-white text-pitch border-2 border-pitch inline-flex items-center gap-1 hover:bg-pitch hover:text-white transition-colors">
                LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Crisp White Form Right */}
        <form onSubmit={submit} className="bg-white p-8 sm:p-10 space-y-4">
          <div className="font-mono text-xs font-bold uppercase text-pitch pb-3 border-b-2 border-pitch">
            Direct Transmission Form
          </div>
          <input
            type="text"
            required
            placeholder="YOUR NAME"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-4 py-3 border-2 border-pitch bg-blueprint/40 font-mono text-xs text-pitch placeholder-pitch/50 focus:bg-white focus:outline-none focus:border-cobalt"
          />
          <input
            type="email"
            required
            placeholder="YOUR EMAIL"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-4 py-3 border-2 border-pitch bg-blueprint/40 font-mono text-xs text-pitch placeholder-pitch/50 focus:bg-white focus:outline-none focus:border-cobalt"
          />
          <textarea
            rows={4}
            required
            placeholder="MESSAGE..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full px-4 py-3 border-2 border-pitch bg-blueprint/40 font-mono text-xs text-pitch placeholder-pitch/50 focus:bg-white focus:outline-none focus:border-cobalt resize-y"
          />
          {status === 'sent' && <div className="p-2 bg-mint/15 border-2 border-mint font-mono text-xs font-bold text-mint">TRANSMITTED.</div>}
          {status === 'err' && <div className="p-2 bg-cobalt/10 border-2 border-cobalt font-mono text-xs font-bold text-cobalt">FAILED — EMAIL {profileData.email}</div>}
          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full py-3 bg-pitch text-white border-2 border-pitch bp-shadow-sm bp-press hover:bg-cobalt font-mono text-xs font-bold uppercase tracking-wider"
          >
            {status === 'sending' ? 'SENDING...' : 'SEND MESSAGE →'}
          </button>
        </form>
      </div>
      </PopOut>
    </section>
  );
};
