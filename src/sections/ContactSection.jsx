import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent
  const [sentMode, setSentMode] = useState('gmail'); // web3forms | gmail
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@') || !form.message.trim()) {
      setError('Please enter your name, a valid email, and a message.');
      return;
    }

    setError('');
    const web3Key = import.meta.env.VITE_WEB3FORMS_KEY;

    if (web3Key) {
      setStatus('sending');
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3Key,
            name: form.name,
            email: form.email,
            message: form.message,
            subject: `Portfolio Inquiry from ${form.name}`,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Submission failed');
        }
        setSentMode('web3forms');
        setStatus('sent');
        setForm({ name: '', email: '', message: '' });
        return;
      } catch {
        setError('Could not send automatically — opening Gmail compose instead.');
      }
    }

    // Guaranteed delivery with zero third-party activation: open pre-filled Gmail compose
    const subject = `Portfolio Inquiry from ${form.name}`;
    const body = `${form.message}\n\n---\nFrom: ${form.name} (${form.email})`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(
      PROFILE.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    setSentMode('gmail');
    setStatus('sent');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="bg-[#09090D] px-2 sm:px-3 py-3">
      <div className="relative rounded-[2rem] sm:rounded-[2.75rem] bg-[#F3F2EE] text-[#0A0A0C] py-20 sm:py-28 px-4 sm:px-8 overflow-hidden shadow-2xl">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="hidden xl:block pointer-events-none absolute -right-10 -bottom-10"
          aria-hidden="true"
        >
          <svg viewBox="0 0 180 180" className="w-44 h-44 drop-shadow-[0_18px_30px_rgba(124,58,237,0.25)]">
            <defs>
              <radialGradient id="contact-orb" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stopColor="#FFA6B8" />
                <stop offset="55%" stopColor="#FF4D6D" />
                <stop offset="100%" stopColor="#7C3AED" />
              </radialGradient>
            </defs>
            <circle cx="90" cy="90" r="72" fill="url(#contact-orb)" />
          </svg>
        </motion.div>

        <div className="relative z-10 max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="font-editorial italic text-2xl sm:text-3xl text-[#7C3AED]">
              Start a conversation
            </p>
            <h2 className="font-tall text-[clamp(3.25rem,8vw,6.5rem)] leading-[0.88] uppercase tracking-tight mt-1">
              LET&apos;S GET IN TOUCH
            </h2>
            <a
              href={`https://mail.google.com/mail/?view=cm&to=${PROFILE.email}`}
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-5 font-editorial italic text-2xl sm:text-3xl text-[#FF4D6D] underline decoration-[#FF4D6D]/50 underline-offset-4 hover:text-[#7C3AED] transition-colors"
            >
              {PROFILE.email}
            </a>
          </div>

          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-white/90 border border-black/15 p-6 sm:p-8 space-y-4 shadow-xl"
            >
              {status === 'sent' ? (
                <div className="py-10 text-center space-y-3">
                  <CheckCircle2 size={36} className="mx-auto text-[#10B981]" />
                  <h3 className="font-tall text-3xl uppercase">
                    {sentMode === 'web3forms' ? 'MESSAGE SENT' : 'GMAIL OPENED'}
                  </h3>
                  <p className="text-sm text-[#52525B]">
                    {sentMode === 'web3forms'
                      ? 'Thanks for reaching out — your message has been sent.'
                      : 'Your pre-filled message opened in Gmail — click Send there to deliver it.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-2 px-5 py-2 rounded-full border border-black/20 font-mono text-xs uppercase hover:bg-black hover:text-white transition-colors"
                  >
                    SEND ANOTHER
                  </button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block font-mono text-[11px] uppercase tracking-wider text-[#52525B] mb-1">
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F2EE]/80 border border-black/15 text-sm focus:outline-none focus:border-[#7C3AED]"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block font-mono text-[11px] uppercase tracking-wider text-[#52525B] mb-1">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@domain.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F2EE]/80 border border-black/15 text-sm focus:outline-none focus:border-[#7C3AED]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-msg" className="block font-mono text-[11px] uppercase tracking-wider text-[#52525B] mb-1">
                      Project / Idea
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me about what you're building..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F2EE]/80 border border-black/15 text-sm focus:outline-none focus:border-[#7C3AED] resize-none"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-[#FF4D6D]">{error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-chroma w-full inline-flex items-center justify-center text-white font-mono text-xs font-semibold tracking-widest uppercase disabled:opacity-60"
                  >
                    <span className="inline-flex items-center gap-2">
                      {status === 'sending' ? 'SENDING...' : 'SEND MESSAGE'}
                      <Send size={14} />
                    </span>
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
