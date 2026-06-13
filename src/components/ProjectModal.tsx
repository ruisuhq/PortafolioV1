import { useEffect } from 'react'
import { useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, Github, X } from 'lucide-react'
import type { Project } from '../types'

type Props = {
    project: Project | null
    onClose: () => void
}

export default function ProjectModal({ project, onClose }: Props) {
    const closeButtonRef = useRef<HTMLButtonElement | null>(null)
    const lastActiveElementRef = useRef<HTMLElement | null>(null)

    useEffect(() => {
        if (!project) return

        lastActiveElementRef.current = document.activeElement as HTMLElement | null

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose()
            }
        }

        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', handleKeyDown)

        queueMicrotask(() => {
            closeButtonRef.current?.focus()
        })

        return () => {
            document.body.style.overflow = ''
            window.removeEventListener('keydown', handleKeyDown)
            lastActiveElementRef.current?.focus()
        }
    }, [onClose, project])

    return (
        <AnimatePresence>
            {project ? (
                <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
                    <motion.div
                        initial={{ opacity: 0, y: 24, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 16, scale: 0.98 }}
                        transition={{ duration: 0.25 }}
                        className="glass relative w-full max-w-2xl rounded-[1.75rem] p-6"
                        onClick={(event) => event.stopPropagation()}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="project-modal-title"
                        aria-describedby="project-modal-description"
                    >
                        <button ref={closeButtonRef} type="button" onClick={onClose} className="focus-ring absolute right-4 top-4 rounded-full border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:text-white">
                            <X size={18} />
                        </button>

                        <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{project.year}</p>
                        <h3 id="project-modal-title" className="mt-2 text-2xl font-semibold text-white">{project.title}</h3>
                        <p id="project-modal-description" className="mt-4 text-sm leading-7 text-slate-300">{project.longDescription}</p>

                        <div className="mt-5 grid gap-4 md:grid-cols-2">
                            <div>
                                <h4 className="text-sm font-semibold text-white">Problem solved</h4>
                                <p className="mt-2 text-sm leading-7 text-slate-300">{project.problemSolved}</p>
                            </div>
                            <div>
                                <h4 className="text-sm font-semibold text-white">Evidence</h4>
                                <ul className="mt-2 space-y-2 text-sm leading-7 text-slate-300">
                                    {project.evidence.map((item) => (
                                        <li key={item} className="flex gap-2">
                                            <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-accent/80" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
                            <h4 className="text-sm font-semibold text-white">What I learned</h4>
                            <ul className="mt-2 space-y-2 text-sm leading-7 text-slate-300">
                                {project.learnings.map((item) => (
                                    <li key={item} className="flex gap-2">
                                        <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-white/60" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="mt-5 flex flex-wrap gap-2">
                            {project.stack.map((tech) => (
                                <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200">
                                    {tech}
                                </span>
                            ))}
                        </div>

                        <div className="mt-6 flex flex-wrap gap-3">
                            {project.repoUrl ? (
                                <a href={project.repoUrl} target="_blank" rel="noreferrer" className="focus-ring inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-slate-950">
                                    <Github size={16} /> Repo
                                </a>
                            ) : null}
                            {project.demoUrl ? (
                                <a href={project.demoUrl} target="_blank" rel="noreferrer" className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white">
                                    <ExternalLink size={16} /> Demo
                                </a>
                            ) : null}
                        </div>
                    </motion.div>
                </motion.div>
            ) : null}
        </AnimatePresence>
    )
}
