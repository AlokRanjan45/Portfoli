import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import ProjectPreview from './ProjectPreviews';
import SectionHeading from './SectionHeading';
import Tilt3DCard from './Tilt3DCard';

export default function ProjectsSection() {
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    if (activeProject) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [activeProject]);

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Real-World Applications & Intelligent Systems."
          subtitle="Interactive previews of full-stack platforms, ML road-risk telemetry, and multilingual Generative AI assistants I have built."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="h-full"
            >
              <Tilt3DCard
                maxTilt={6}
                className="glass-panel glass-panel-hover rounded-3xl p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  {/* Interactive Custom Visual Preview */}
                  <ProjectPreview type={project.previewType} />

                  {/* Category Badge & Title */}
                  <div className="mt-5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-[11px] font-mono text-cyan-300">
                      <Layers className="h-3 w-3" />
                      {project.badge}
                    </span>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-3">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-cyan-200/80 mt-0.5">
                      {project.subtitle}
                    </p>

                    <p className="mt-3 text-sm text-slate-300/90 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Stack Badges */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-slate-900/80 px-2.5 py-1 text-[11px] font-mono text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Footer */}
                <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2.5">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-semibold text-white transition-all hover:border-cyan-400/45 hover:bg-cyan-400/10"
                  >
                    <Github className="h-3.5 w-3.5 text-cyan-300" />
                    <span>GitHub</span>
                  </a>

                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-transform hover:scale-[1.02]"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </Tilt3DCard>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Architecture & Highlights Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl p-6 sm:p-8 shadow-2xl border-cyan-400/25"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white hover:border-cyan-400/40"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-[11px] font-mono text-cyan-300">
                {activeProject.badge}
              </span>

              <h3
                id="modal-project-title"
                className="font-display text-2xl sm:text-3xl font-bold text-white mt-3"
              >
                {activeProject.title}
              </h3>
              <p className="text-sm text-cyan-200/80 mt-1">
                {activeProject.subtitle}
              </p>

              <div className="mt-5">
                <ProjectPreview type={activeProject.previewType} />
              </div>

              <p className="mt-5 text-sm sm:text-base text-slate-300 leading-relaxed">
                {activeProject.description}
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-mono uppercase tracking-[0.18em] text-cyan-300 mb-3">
                  Key Engineering Highlights
                </h4>
                <ul className="space-y-2.5">
                  {activeProject.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="text-xs font-mono uppercase tracking-[0.18em] text-slate-400 mb-2.5">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-slate-900/90 px-3 py-1 text-xs font-mono text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center gap-3">
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:border-cyan-400/45 hover:bg-cyan-400/10"
                >
                  <Github className="h-4 w-4 text-cyan-300" />
                  View Source on GitHub
                </a>

                {activeProject.liveDemoUrl && (
                  <a
                    href={activeProject.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-4 py-2.5 text-sm font-semibold text-slate-950"
                  >
                    <span>Open Live Demo</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
