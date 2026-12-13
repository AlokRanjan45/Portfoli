import { motion } from 'framer-motion';
import { Code2, ShieldCheck, Sparkles, Trophy } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Tilt3DCard from './Tilt3DCard';

const ITEM_ICONS = {
  hackathon: Trophy,
  dsa: Code2,
  'fullstack-qa': ShieldCheck,
  'ai-learning': Sparkles,
};

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience & Achievements"
          title="Problem Solving, Hackathons & Engineering Growth."
          subtitle="Practical milestones spanning competitive hackathon builds, DSA practice, full-stack architecture, and AI/ML experimentation."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EXPERIENCE_ITEMS.map((item, idx) => {
            const Icon = ITEM_ICONS[item.id] || Sparkles;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <Tilt3DCard
                  maxTilt={6}
                  className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-cyan-400/15 to-indigo-500/20 text-cyan-300">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-cyan-300">
                            {item.category}
                          </span>
                          <h3 className="font-display text-lg sm:text-xl font-bold text-white mt-0.5">
                            {item.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs font-mono text-indigo-300/90 mb-3">
                      {item.period}
                    </p>

                    <p className="text-sm sm:text-[15px] text-slate-300/90 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/10 bg-slate-900/80 px-2.5 py-1 text-[11px] font-mono text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Tilt3DCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
