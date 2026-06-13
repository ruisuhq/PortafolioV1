import { useMemo, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import type { Project } from '../types'
import ProjectCard from './ProjectCard'

type Props = {
    projects: Project[]
    onSelect: (project: Project) => void
}

const filters = ['All', 'Python', 'Dart', 'Unity', 'Frontend']

export default function ProjectsSection({ projects, onSelect }: Props) {
    const [activeFilter, setActiveFilter] = useState('All')
    const reduce = useReducedMotion()

    const visibleProjects = useMemo(() => {
        if (activeFilter === 'All') return projects
        return projects.filter((project) => project.stack.some((tech) => tech.toLowerCase().includes(activeFilter.toLowerCase())))
    }, [activeFilter, projects])

    return (
        <section id="projects" className="mt-12">
            <h2 className="section-title">Projects</h2>
            <p className="section-copy">Tarjetas dinámicas con contexto, stack y aprendizaje. Haz click para ver detalles del proyecto.</p>

            <div className="mt-6 flex flex-wrap gap-2">
                {filters.map((filter) => (
                    <button
                        key={filter}
                        type="button"
                        onClick={() => setActiveFilter(filter)}
                        className={`rounded-full border px-4 py-2 text-sm transition focus-ring ${activeFilter === filter ? 'border-accent/30 bg-accent/10 text-accent' : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'}`}
                    >
                        {filter}
                    </button>
                ))}
            </div>

            <div className={`mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-2 ${reduce ? '' : 'motion-safe:transition'}`}>
                {visibleProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} onSelect={onSelect} />
                ))}
            </div>
        </section>
    )
}
