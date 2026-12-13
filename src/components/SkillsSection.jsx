import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Tilt3DCard from './Tilt3DCard';

const CATEGORY_META = {
  languages: {
    icon: Code2,
    badge: 'text-cyan-300 border-cyan-400/30 bg-cyan-400/10',
    glow: 'rgba(34, 211, 238, 0.16)',
    bar: 'from-cyan-400 to-sky-400',
  },
  frontend: {
    icon: Layout,
    badge: 'text-indigo-300 border-indigo-400/30 bg-indigo-400/10',
    glow: 'rgba(99, 102, 241, 0.18)',
    bar: 'from-indigo-400 to-cyan-400',
  },
  backend: {
    icon: Server,
    badge: 'text-purple-300 border-purple-400/30 bg-purple-400/10',
    glow: 'rgba(168, 85, 247, 0.16)',
    bar: 'from-purple-400 to-indigo-400',
  },
  databases: {
    icon: Database,
    badge: 'text-emerald-300 border-emerald-400/30 bg-emerald-400/10',
    glow: 'rgba(16, 185, 129, 0.16)',
    bar: 'from-emerald-400 to-cyan-400',
  },
  aiml: {
    icon: BrainCircuit,
    badge: 'text-cyan-300 border-cyan-400/30 bg-cyan-400/10',
    glow: 'rgba(34, 211, 238, 0.18)',
    bar: 'from-cyan-400 to-purple-400',
  },
  tools: {
    icon: Wrench,
    badge: 'text-indigo-300 border-indigo-400/30 bg-indigo-400/10',
    glow: 'rgba(99, 102, 241, 0.16)',
    bar: 'from-sky-400 to-indigo-500',
  },
};

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Full-Stack Craft Meets AI & Data Systems."
          subtitle="Interactive breakdown of languages, frameworks, databases, and machine learning tooling from my engineering projects and coursework."
        />

        {/* Interactive Filter Tabs */}
        <div className="mb-10 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`relative rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'text-slate-950 font-semibold'
                : 'text-slate-300 border border-white/10 bg-white/[0.03] hover:text-white hover:border-cyan-400/30'
            }`}
          >
            {selectedCategory === 'all' && (
              <motion.span
                layoutId="skill-filter-pill"
                transition={{ type: 'spring', stiffness: 340, damping: 30 }}
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-400 -z-10"
              />
            )}
            All Stacks
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={`relative rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
                  active
                    ? 'text-slate-950 font-semibold'
                    : 'text-slate-300 border border-white/10 bg-white/[0.03] hover:text-white hover:border-cyan-400/30'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skill-filter-pill"
                    transition={{ type: 'spring', stiffness: 340, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-400 -z-10"
                  />
                )}
                {category.title}
              </button>
            );
          })}
        </div>

        {/* 3D Interactive Category Cards */}
        <div
          className={`grid gap-6 ${
            visibleCategories.length === 1
              ? 'grid-cols-1 max-w-3xl'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleCategories.map((category, idx) => {
            const meta = CATEGORY_META[category.id] || CATEGORY_META.languages;
            const Icon = meta.icon;

            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <Tilt3DCard
                  maxTilt={7}
                  glowColor={meta.glow}
                  className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    {/* Card Header */}
                    <div className="flex items-start justify-between gap-4 mb-6">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${meta.badge}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-bold text-white leading-snug">
                            {category.title}
                          </h3>
                          <p className="text-xs text-slate-400 mt-0.5">
                            {category.subtitle}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Skill Items */}
                    <div className="space-y-3">
                      {category.skills.map((skill, sIdx) => {
                        const hasEditableNumericLevel =
                          typeof skill.level === 'number' &&
                          skill.level >= 0 &&
                          skill.level <= 100;

                        return (
                          <motion.div
                            key={`${category.id}-${skill.name}`}
                            whileHover={{ x: 4 }}
                            transition={{ duration: 0.18 }}
                            className="group rounded-xl border border-white/[0.06] bg-slate-900/65 px-3.5 py-2.5 transition-colors hover:border-cyan-400/35 hover:bg-slate-900/90"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2.5">
                                <span
                                  className={`h-2 w-2 rounded-full bg-gradient-to-r ${meta.bar}`}
                                />
                                <span className="text-sm font-semibold text-slate-100 group-hover:text-white">
                                  {skill.name}
                                </span>
                              </div>

                              <span className="text-[11px] font-mono text-slate-400 group-hover:text-cyan-300 transition-colors">
                                {hasEditableNumericLevel
                                  ? `${skill.level}%`
                                  : skill.tag}
                              </span>
                            </div>

                            {/* Editable animated bar: shows user-set percentage if defined, or sleek animated accent pulse otherwise */}
                            {hasEditableNumericLevel ? (
                              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                                <motion.div
                                  initial={{ width: 0 }}
                                  whileInView={{ width: `${skill.level}%` }}
                                  viewport={{ once: true }}
                                  transition={{
                                    duration: 0.7,
                                    delay: sIdx * 0.05,
                                    ease: 'easeOut',
                                  }}
                                  className={`h-full rounded-full bg-gradient-to-r ${meta.bar}`}
                                />
                              </div>
                            ) : (
                              <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-slate-800/80">
                                <motion.div
                                  initial={{ scaleX: 0 }}
                                  whileInView={{ scaleX: 1 }}
                                  viewport={{ once: true }}
                                  transition={{
                                    duration: 0.55,
                                    delay: sIdx * 0.04,
                                    ease: 'easeOut',
                                  }}
                                  className={`h-full origin-left rounded-full bg-gradient-to-r ${meta.bar} opacity-45 group-hover:opacity-100 transition-opacity`}
                                />
                              </div>
                            )}
                          </motion.div>
                        );
                      })}
                    </div>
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
