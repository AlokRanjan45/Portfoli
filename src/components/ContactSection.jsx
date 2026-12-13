import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Tilt3DCard from './Tilt3DCard';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | sent
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validateField = (field, value) => {
    const trimmed = value.trim();
    if (field === 'name') {
      if (!trimmed) return 'Please enter your name.';
      if (trimmed.length < 2) return 'Name must be at least 2 characters.';
    }
    if (field === 'email') {
      if (!trimmed) return 'Please enter your email address.';
      if (!EMAIL_REGEX.test(trimmed)) return 'Please enter a valid email address.';
    }
    if (field === 'subject') {
      if (!trimmed) return 'Please add a subject.';
      if (trimmed.length < 3) return 'Subject must be at least 3 characters.';
    }
    if (field === 'message') {
      if (!trimmed) return 'Please write a short message.';
      if (trimmed.length < 10) return 'Message should be at least 10 characters.';
    }
    return '';
  };

  const validateAll = (data) => {
    const nextErrors = {};
    Object.keys(data).forEach((key) => {
      const err = validateField(key, data[key]);
      if (err) nextErrors[key] = err;
    });
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
    if (status === 'sent') setStatus('idle');
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      formData.subject.trim() || 'Portfolio Inquiry for Alok Ranjan'
    );
    const body = encodeURIComponent(
      `Hi Alok,\n\n${formData.message.trim()}\n\nFrom: ${formData.name.trim()} (${formData.email.trim()})`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = { name: true, email: true, subject: true, message: true };
    setTouched(allTouched);

    const validationErrors = validateAll(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus('submitting');
    window.setTimeout(() => {
      setStatus('sent');
    }, 450);
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTouched({});
    setErrors({});
    setStatus('idle');
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Build Something Impactful Together."
          subtitle="Open to software engineering, full-stack web development, and AI/ML or data analyst opportunities."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left — Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            <Tilt3DCard
              maxTilt={6}
              className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7 flex flex-col justify-between h-full"
            >
              <div>
                <h3 className="font-display text-2xl font-bold text-white">
                  Direct Channels
                </h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  Reach out directly via email or connect with me on GitHub and
                  LinkedIn.
                </p>

                <div className="mt-6 space-y-3.5">
                  {/* Email Card */}
                  <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 transition-colors hover:border-cyan-400/35">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-300 border border-cyan-400/25">
                          <Mail className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                            Email
                          </p>
                          <a
                            href={`mailto:${PROFILE.email}`}
                            className="block truncate text-sm font-semibold text-white hover:text-cyan-300 transition-colors"
                          >
                            {PROFILE.email}
                          </a>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-mono text-slate-300 hover:border-cyan-400/40 hover:text-white transition-colors"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                            <span className="text-emerald-300">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span className="hidden sm:inline">Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* LinkedIn Card */}
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/70 p-4 transition-all hover:border-indigo-400/40 hover:bg-slate-900/95 group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-400/15 text-indigo-300 border border-indigo-400/25">
                        <Linkedin className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                          LinkedIn
                        </p>
                        <p className="truncate text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors">
                          alok-ranjan-56078328b
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-indigo-300" />
                  </a>

                  {/* GitHub Card */}
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/70 p-4 transition-all hover:border-purple-400/40 hover:bg-slate-900/95 group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-400/15 text-purple-300 border border-purple-400/25">
                        <Github className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                          GitHub
                        </p>
                        <p className="truncate text-sm font-semibold text-white group-hover:text-purple-300 transition-colors">
                          github.com/AlokRanjan45
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-purple-300" />
                  </a>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex items-center gap-2 text-xs font-mono text-slate-400">
                <MapPin className="h-4 w-4 text-cyan-400" />
                <span>Based in {PROFILE.location}</span>
              </div>
            </Tilt3DCard>
          </motion.div>

          {/* Right — Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8"
          >
            {status === 'sent' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex h-full min-h-[360px] flex-col items-center justify-center text-center px-4"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/35 bg-emerald-400/15 text-emerald-300 mb-5">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white">
                  Message Prepared &amp; Validated!
                </h3>
                <p className="mt-2 max-w-md text-sm text-slate-300 leading-relaxed">
                  Thanks, <span className="text-white font-semibold">{formData.name}</span>.
                  Since this portfolio runs as a static frontend, click below to send
                  your validated message directly via your email app, or send another
                  note.
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-5 py-3 text-sm font-semibold text-slate-950"
                  >
                    <Mail className="h-4 w-4" />
                    Send via Email App
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:border-cyan-400/40"
                  >
                    Write Another Message
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    Send a Message
                  </h3>
                  <span className="text-xs font-mono text-slate-400">
                    * Required fields
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Recruiter / Collaborator Name"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full rounded-xl border bg-slate-900/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                        errors.name
                          ? 'border-rose-400/70 focus:border-rose-400'
                          : 'border-white/10 focus:border-cyan-400/60'
                      }`}
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full rounded-xl border bg-slate-900/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                        errors.email
                          ? 'border-rose-400/70 focus:border-rose-400'
                          : 'border-white/10 focus:border-cyan-400/60'
                      }`}
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Software Engineer Opportunity / Project Collaboration"
                    aria-invalid={Boolean(errors.subject)}
                    className={`w-full rounded-xl border bg-slate-900/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                      errors.subject
                        ? 'border-rose-400/70 focus:border-rose-400'
                        : 'border-white/10 focus:border-cyan-400/60'
                    }`}
                  />
                  {errors.subject && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-300"
                    >
                      Message *
                    </label>
                    <span className="text-[11px] font-mono text-slate-500">
                      {formData.message.trim().length} chars
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Tell me about the role, project, or conversation..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full resize-none rounded-xl border bg-slate-900/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                      errors.message
                        ? 'border-rose-400/70 focus:border-rose-400'
                        : 'border-white/10 focus:border-cyan-400/60'
                    }`}
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_12px_30px_-10px_rgba(34,211,238,0.65)] transition-all hover:scale-[1.02] disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    <span>
                      {status === 'submitting' ? 'Sending...' : 'Send Message'}
                    </span>
                  </button>

                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-xs font-mono text-slate-400 hover:text-cyan-300 transition-colors"
                  >
                    Or email {PROFILE.email} directly
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
