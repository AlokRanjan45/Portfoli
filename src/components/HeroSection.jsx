import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ChevronDown,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import alokPhoto from '../assets/alok-ranjan.jpg';
import { PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const heroRef = useRef(null);
  const orbOneRef = useRef(null);
  const orbTwoRef = useRef(null);
  const portraitWrapRef = useRef(null);

  // Interactive 3D tilt for the hero portrait frame
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 180,
    damping: 22,
  });

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !heroRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (orbOneRef.current) {
        gsap.to(orbOneRef.current, {
          y: 90,
          x: -30,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
      if (orbTwoRef.current) {
        gsap.to(orbTwoRef.current, {
          y: -70,
          x: 40,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handlePortraitPointerMove = (e) => {
    if (!portraitWrapRef.current || e.pointerType === 'touch') return;
    const rect = portraitWrapRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePortraitPointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden"
    >
      {/* Parallax Ambient Gradient Orbs */}
      <div
        ref={orbOneRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-cyan-500/15 blur-[110px]"
      />
      <div
        ref={orbTwoRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 h-[460px] w-[460px] rounded-full bg-indigo-600/20 blur-[130px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column — Narrative & Actions */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-1.5 text-xs font-medium text-emerald-200 mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>{PROFILE.availability}</span>
            </motion.div>

            {/* Name Greeting */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-mono text-sm sm:text-base tracking-wide text-cyan-300 mb-3"
            >
              {PROFILE.greeting}
            </motion.p>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[4rem] font-bold tracking-tight text-white leading-[1.08]"
            >
              Building{' '}
              <span className="text-gradient-primary animate-gradient-x">
                Intelligent Solutions
              </span>{' '}
              Through Code.
            </motion.h1>

            {/* Animated Role Switcher */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-lg sm:text-xl font-medium"
            >
              <span className="inline-flex items-center gap-2 text-slate-400">
                <Terminal className="h-4 w-4 text-cyan-400" />
                <span>Role:</span>
              </span>
              <div className="relative h-8 min-w-[240px] sm:min-w-[270px] overflow-hidden flex items-center justify-center lg:justify-start">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PROFILE.roles[roleIndex]}
                    initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -14, filter: 'blur(4px)' }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="inline-flex items-center gap-2 font-display font-semibold text-cyan-300"
                  >
                    <span>{PROFILE.roles[roleIndex]}</span>
                    <span className="inline-block h-5 w-[2px] bg-cyan-400 animate-pulse" />
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Short Pitch */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="mt-5 max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg text-slate-300/90 leading-relaxed"
            >
              {PROFILE.tagline}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <button
                type="button"
                onClick={scrollToProjects}
                className="group relative inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-950 shadow-[0_12px_35px_-10px_rgba(34,211,238,0.65)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_16px_45px_-8px_rgba(34,211,238,0.85)]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeDownloadName}
                className="inline-flex items-center gap-2.5 rounded-xl border border-slate-700/80 bg-slate-900/75 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-100 backdrop-blur-md transition-all duration-300 hover:border-cyan-400/50 hover:bg-slate-800/85 hover:text-cyan-200"
              >
                <Download className="h-4 w-4 text-cyan-400" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Social Links & Location */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.44 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3"
            >
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Alok Ranjan on GitHub"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-300 transition-all hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-white"
              >
                <Github className="h-4 w-4 text-cyan-300" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Alok Ranjan on LinkedIn"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-300 transition-all hover:border-indigo-400/40 hover:bg-indigo-400/10 hover:text-white"
              >
                <Linkedin className="h-4 w-4 text-indigo-300" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email Alok Ranjan"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-300 transition-all hover:border-purple-400/40 hover:bg-purple-400/10 hover:text-white"
              >
                <Mail className="h-4 w-4 text-purple-300" />
                <span>Email</span>
              </a>

              <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-cyan-400/80" />
                {PROFILE.location}
              </span>
            </motion.div>
          </div>

          {/* Right Column — 3D Interactive Photo Showcase */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              ref={portraitWrapRef}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onPointerMove={handlePortraitPointerMove}
              onPointerLeave={handlePortraitPointerLeave}
              className="perspective-1000 relative flex items-center justify-center py-6 px-4"
            >
              <motion.div
                style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                className="relative"
              >
                {/* Outer Glowing Halo */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-6 rounded-full bg-gradient-to-tr from-cyan-500/25 via-indigo-500/20 to-purple-500/25 blur-2xl animate-pulse-slow"
                />

                {/* Rotating Dashed Orbital Ring */}
                <motion.div
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                  className="absolute -inset-5 rounded-full border border-dashed border-cyan-400/30"
                />

                {/* Second Counter-Rotating Ring */}
                <motion.div
                  aria-hidden="true"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                  className="absolute -inset-9 rounded-full border border-indigo-400/15"
                />

                {/* Main Circular Profile Frame */}
                <div className="relative h-64 w-64 sm:h-72 sm:w-72 md:h-80 md:w-80 rounded-full p-[3px] bg-gradient-to-br from-cyan-400 via-indigo-500 to-purple-500 shadow-[0_25px_70px_-15px_rgba(34,211,238,0.45)]">
                  <div className="relative h-full w-full overflow-hidden rounded-full bg-slate-900">
                    <img
                      src={alokPhoto}
                      alt={PROFILE.photoAlt}
                      className="h-full w-full object-cover object-top scale-[1.03] transition-transform duration-500 hover:scale-[1.07]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-cyan-500/10" />
                  </div>
                </div>

                {/* Floating 3D Badge Top Left */}
                <motion.div
                  animate={{ y: [0, -7, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ transform: 'translateZ(36px)' }}
                  className="glass-panel absolute -left-3 sm:-left-8 top-4 rounded-2xl px-3.5 py-2 shadow-xl border-cyan-400/30"
                >
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-cyan-300" />
                    <div>
                      <p className="text-[11px] font-mono text-cyan-300 leading-none">
                        SPECIALIZATION
                      </p>
                      <p className="text-xs font-semibold text-white mt-0.5">
                        CSE (AI &amp; ML)
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Floating 3D Badge Bottom Right */}
                <motion.div
                  animate={{ y: [0, 7, 0] }}
                  transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                  style={{ transform: 'translateZ(42px)' }}
                  className="glass-panel absolute -right-2 sm:-right-7 bottom-4 rounded-2xl px-3.5 py-2 shadow-xl border-indigo-400/30"
                >
                  <p className="text-[11px] font-mono text-indigo-300 leading-none">
                    CORE STACK
                  </p>
                  <p className="text-xs font-semibold text-white mt-0.5">
                    Java • Python • FastAPI
                  </p>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Down Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-12 lg:mt-16 flex justify-center"
        >
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group inline-flex flex-col items-center gap-1.5 text-xs font-mono uppercase tracking-[0.2em] text-slate-400 hover:text-cyan-300 transition-colors"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="h-4 w-4 text-cyan-400" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
