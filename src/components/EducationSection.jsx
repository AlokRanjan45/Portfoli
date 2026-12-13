import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Tilt3DCard from './Tilt3DCard';

gsap.registerPlugin(ScrollTrigger);

export default function EducationSection() {
  const timelineRef = useRef(null);
  const progressLineRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !timelineRef.current || !progressLineRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 75%',
            end: 'bottom 70%',
            scrub: 0.6,
          },
        }
      );
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Foundation in Computer Science & AI."
          subtitle="Timeline of my undergraduate specialization in Artificial Intelligence & Machine Learning and secondary schooling."
        />

        <div ref={timelineRef} className="relative mx-auto max-w-4xl">
          {/* Static Background Track */}
          <div
            aria-hidden="true"
            className="absolute left-5 sm:left-7 top-3 bottom-3 w-[2px] bg-slate-800"
          />

          {/* GSAP Animated Progress Line */}
          <div
            ref={progressLineRef}
            aria-hidden="true"
            className="absolute left-5 sm:left-7 top-3 bottom-3 w-[2px] origin-top bg-gradient-to-b from-cyan-400 via-indigo-500 to-purple-500 shadow-[0_0_16px_rgba(34,211,238,0.65)]"
          />

          <div className="space-y-8">
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="relative pl-14 sm:pl-20"
              >
                {/* Timeline Node */}
                <div
                  className={`absolute left-[9px] sm:left-[17px] top-6 flex h-6 w-6 items-center justify-center rounded-full border-2 ${
                    edu.current
                      ? 'border-cyan-300 bg-slate-950 shadow-[0_0_18px_rgba(34,211,238,0.8)]'
                      : 'border-indigo-400 bg-slate-950'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      edu.current ? 'bg-cyan-400 animate-pulse' : 'bg-indigo-400'
                    }`}
                  />
                </div>

                <Tilt3DCard
                  maxTilt={5}
                  className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        {edu.current && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-mono text-emerald-300">
                            Pursuing
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300">
                          <Calendar className="h-3.5 w-3.5" />
                          {edu.period}
                        </span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                        {edu.degree}
                      </h3>

                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-300">
                        <span className="inline-flex items-center gap-1.5 font-medium text-indigo-200">
                          <GraduationCap className="h-4 w-4 text-indigo-400" />
                          {edu.institution}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-slate-400">
                          <MapPin className="h-3.5 w-3.5 text-cyan-400/80" />
                          {edu.location}
                        </span>
                      </div>
                    </div>

                    {/* Score Badge */}
                    <div className="shrink-0 self-start rounded-2xl border border-cyan-400/25 bg-cyan-400/10 px-4 py-2.5 text-left sm:text-right">
                      <span className="flex items-center sm:justify-end gap-1.5 text-[11px] font-mono uppercase tracking-wider text-cyan-300">
                        <Award className="h-3.5 w-3.5" />
                        {edu.scoreLabel}
                      </span>
                      <p className="font-display text-lg sm:text-xl font-bold text-white mt-0.5">
                        {edu.scoreValue}
                      </p>
                    </div>
                  </div>

                  {edu.highlights?.length > 0 && (
                    <ul className="mt-5 pt-4 border-t border-white/10 space-y-2 text-sm text-slate-300/90">
                      {edu.highlights.map((note) => (
                        <li key={note} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
