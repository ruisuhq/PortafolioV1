import { useState } from 'react'
import { Github, Linkedin, Mail, Menu, X } from 'lucide-react'

type Props = {
    activeSection?: string
}

const sections = [
    ['About', '#about', 'about'],
    ['Projects', '#projects', 'projects'],
    ['Timeline', '#timeline', 'timeline'],
    ['Values', '#values', 'values'],
    ['Contact', '#contact', 'contact'],
] as const

export default function Header({ activeSection = 'home' }: Props) {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <header className="sticky top-0 z-40 border-b border-white/10 bg-bg/80 backdrop-blur-xl">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                <a href="#home" className="group flex items-center gap-3 focus-ring">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 font-mono text-sm font-semibold text-accent shadow-glow transition group-hover:-translate-y-0.5">
                        rq
                    </span>
                    <div>
                        <p className="text-sm font-semibold text-white">ruisuhq</p>
                        <p className="text-xs text-slate-400">Luis Gerardo Briceño Caguado</p>
                    </div>
                </a>

                <nav className="hidden items-center gap-2 md:flex">
                    {sections.map(([label, href, sectionId]) => (
                        <a
                            key={href}
                            href={href}
                            aria-current={activeSection === sectionId ? 'page' : undefined}
                            className={`rounded-full px-3 py-2 text-sm transition focus-ring ${activeSection === sectionId ? 'bg-accent/10 text-accent' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}
                        >
                            {label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <a href="https://github.com/ruisuhq" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:text-white focus-ring">
                        <Github size={18} />
                    </a>
                    <a href="https://www.linkedin.com/in/ruisuhq/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:text-white focus-ring">
                        <Linkedin size={18} />
                    </a>
                    <a href="mailto:luis.briceño@example.com" aria-label="Email" className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:text-white focus-ring">
                        <Mail size={18} />
                    </a>
                    <button
                        type="button"
                        className="ml-1 inline-flex rounded-full border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:text-white focus-ring md:hidden"
                        aria-expanded={menuOpen}
                        aria-controls="mobile-navigation"
                        aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
                        onClick={() => setMenuOpen((value) => !value)}
                    >
                        {menuOpen ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>
            </div>

            <div className={`border-t border-white/10 md:hidden ${menuOpen ? 'block' : 'hidden'}`} id="mobile-navigation">
                <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6 lg:px-8">
                    {sections.map(([label, href, sectionId]) => (
                        <a
                            key={href}
                            href={href}
                            onClick={() => setMenuOpen(false)}
                            aria-current={activeSection === sectionId ? 'page' : undefined}
                            className={`rounded-2xl px-4 py-3 text-sm transition focus-ring ${activeSection === sectionId ? 'bg-accent/10 text-accent' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}
                        >
                            {label}
                        </a>
                    ))}
                </nav>
            </div>
        </header>
    )
}
