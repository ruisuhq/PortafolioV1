import { ExternalLink, Github } from 'lucide-react'
import type { Project } from '../types'
import { motion, useReducedMotion } from 'framer-motion'
import { cardHover } from '../lib/motion'

type Props = {
    project: Project
    onSelect: (project: Project) => void
}

export default function ProjectCard({ project, onSelect }: Props) {
    const reduce = useReducedMotion()

    const evidencePreview = project.evidence.slice(0, 2)

    return (
        <motion.article whileHover={reduce ? undefined : cardHover} className="glass group overflow-hidden rounded-[1.5rem] p-5 transition">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{project.year}</p>
                    <h3 className="mt-2 text-xl font-semibold text-white">{project.title}</h3>
                </div>
                {project.featured ? <span className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">Featured</span> : null}
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-300">{project.shortDescription}</p>

            <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-[0.65rem] uppercase tracking-[0.22em] text-slate-400">Evidence</p>
                <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-300">
                    {evidencePreview.map((item) => (
                        <li key={item} className="flex gap-2">
                            <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-accent/80" />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                    <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-200">
                        {tech}
                    </span>
                ))}
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
                <button type="button" onClick={() => onSelect(project)} className="text-sm font-medium text-accent transition hover:text-white focus-ring" aria-label={`Ver detalles del proyecto ${project.title}`}>
                    View details
                </button>
                <div className="flex items-center gap-2 text-slate-400">
                    {project.repoUrl ? (
                        <a href={project.repoUrl} target="_blank" rel="noreferrer" aria-label={`Repositorio de ${project.title}`} className="rounded-full border border-white/10 bg-white/5 p-2 transition hover:text-white focus-ring">
                            <Github size={16} />
                        </a>
                    ) : null}
                    {project.demoUrl ? (
                        <a href={project.demoUrl} target="_blank" rel="noreferrer" aria-label={`Demo de ${project.title}`} className="rounded-full border border-white/10 bg-white/5 p-2 transition hover:text-white focus-ring">
                            <ExternalLink size={16} />
                        </a>
                    ) : null}
                </div>
            </div>
        </motion.article>
    )
}
