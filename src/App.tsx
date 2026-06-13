import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import TechStack from './components/TechStack'
import ProjectsSection from './components/ProjectsSection'
import Timeline from './components/Timeline'
import Values from './components/Values'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SEOHead from './components/SEOHead'
import ProjectModal from './components/ProjectModal'
import { projects } from './data/projects'
import { publicUrl } from './lib/publicUrl'
import type { Project } from './types'

export default function App() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null)
    const [activeSection, setActiveSection] = useState('home')

    const siteDescription = 'Portafolio de Luis Gerardo Briceño Caguado (ruisuhq): estudiante de Ingeniería en Software enfocado en full-stack, backend, arquitectura clara y crecimiento técnico.'

    useEffect(() => {
        const sectionIds = ['home', 'about', 'projects', 'timeline', 'values', 'contact']
        const observers = new IntersectionObserver(
            (entries) => {
                const visibleEntry = entries.find((entry) => entry.isIntersecting)
                if (visibleEntry?.target.id) {
                    setActiveSection(visibleEntry.target.id)
                }
            },
            {
                rootMargin: '-20% 0px -65% 0px',
                threshold: 0.1,
            },
        )

        for (const sectionId of sectionIds) {
            const section = document.getElementById(sectionId)
            if (section) {
                observers.observe(section)
            }
        }

        return () => observers.disconnect()
    }, [])

    return (
        <div className="min-h-screen bg-bg text-slate-100">
            <a href="#content" className="skip-link">
                Saltar al contenido
            </a>
            <SEOHead
                title="Luis Gerardo Briceño Caguado — ruisuhq"
                description={siteDescription}
                image={publicUrl('avatar-icon.png')}
                url={publicUrl('')}
            />
            <Header activeSection={activeSection} />
            <main id="content" className="mx-auto max-w-6xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
                <Hero />
                <About />
                <TechStack />
                <ProjectsSection projects={projects} onSelect={setSelectedProject} />
                <Timeline />
                <Values />
                <Contact />
            </main>
            <Footer />
            <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        </div>
    )
}
