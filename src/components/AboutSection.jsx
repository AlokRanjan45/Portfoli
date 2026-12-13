import { motion } from 'framer-motion';
import { BookOpen, Cpu, GraduationCap, Layers, Sparkles } from 'lucide-react';
import { ABOUT } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Tilt3DCard from './Tilt3DCard';

const HIGHLIGHT_ICONS = [GraduationCap, Layers, Cpu, Sparkles];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Bridging Full-Stack Engineering & Applied AI."
          subtitle="Focused on building clean, scalable software backed by strong computer science fundamentals and real-world data flows."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 lg:p-10"
          >
            <div className="space-y-5 text-slate-300 text-base sm:text-[17px] leading-relaxed">
              <p className="text-white font-medium text-lg sm:text-xl leading-relaxed">
                {ABOUT.intro}
              </p>
              <p className="text-slate-300/90">{ABOUT.details}</p>
            </div>

            {/* Academic Coursework */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-cyan-300 mb-4">
                <BookOpen className="h-4 w-4" />
                <span>Relevant Academic Coursework</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {ABOUT.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded-xl border border-slate-700/80 bg-slate-900/70 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 3D Highlight Bento Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ABOUT.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                >
                  <Tilt3DCard
                    maxTilt={10}
                    className="glass-panel glass-panel-hover rounded-2xl p-5 sm:p-6 flex flex-col justify-between"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-indigo-500/20 border border-cyan-400/25 text-cyan-300 mb-4">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                        {item.label}
                      </p>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white mt-1">
                        {item.value}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-400 mt-1.5">
                        {item.sub}
                      </p>
                    </div>
                  </Tilt3DCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
