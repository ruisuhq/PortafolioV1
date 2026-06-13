import { ArrowUpRight, FileDown, Github, Linkedin } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, stagger } from '../lib/motion'
import { publicUrl } from '../lib/publicUrl'

export default function Hero() {
    const reduce = useReducedMotion()

    return (
        <section id="home" className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 px-6 py-14 shadow-glow sm:px-10 sm:py-18 lg:px-14">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid bg-grid opacity-[0.18]" />
            <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute left-0 bottom-0 h-72 w-72 rounded-full bg-accent2/10 blur-3xl" />

            <motion.div
                className="relative z-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center"
                initial={reduce ? false : 'hidden'}
                animate="visible"
                variants={stagger}
            >
                <div>
                    <motion.p variants={fadeUp} className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                        <span className="h-2 w-2 rounded-full bg-accent" />
                        Ingeniería en Software · CUCEI · Full-stack con foco en backend y arquitectura
                    </motion.p>

                    <motion.h1 variants={fadeUp} className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                        Luis Gerardo Briceño Caguado
                        <span className="mt-3 block text-slate-300">ruisuhq</span>
                    </motion.h1>

                    <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                        Construyo software con fundamentos claros, código mantenible y enfoque real en problemas útiles. Me interesa el backend, la arquitectura, los sistemas y el crecimiento técnico constante; prefiero soluciones que se puedan explicar, mantener y ampliar.
                    </motion.p>

                    <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
                        <a className="focus-ring inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-slate-950 transition hover:translate-y-[-1px]" href="#projects">
                            Ver proyectos <ArrowUpRight size={16} />
                        </a>
                        <a className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10" href="https://github.com/ruisuhq" target="_blank" rel="noopener noreferrer">
                            <Github size={16} /> GitHub
                        </a>
                        <a className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10" href="https://www.linkedin.com/in/ruisuhq/" target="_blank" rel="noopener noreferrer">
                            <Linkedin size={16} /> LinkedIn
                        </a>
                        <a className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10" href={publicUrl('cv.pdf')} download>
                            <FileDown size={16} /> CV
                        </a>
                    </motion.div>
                </div>

                <motion.aside variants={fadeUp} className="glass relative overflow-hidden rounded-[1.75rem] p-5">
                    <div className="flex items-start gap-4">
                        <img src={publicUrl('avatar-icon.png')} alt="Foto de perfil de ruisuhq" width="96" height="96" decoding="async" className="h-24 w-24 rounded-3xl border border-white/10 bg-slate-900 object-cover" />
                        <div>
                            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Current focus</p>
                            <p className="mt-2 text-lg font-semibold text-white">Backend, arquitectura y productos web estáticos con buen rendimiento.</p>
                        </div>
                    </div>

                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                        {[
                            ['Stack', 'Python · Dart · C/C++ · SQL'],
                            ['Trabajo', 'Apps de escritorio · scraping · utilidades'],
                            ['Interés', 'Backend · algoritmos · sistemas'],
                            ['Entorno', 'UDG CUCEI · mejora continua'],
                        ].map(([label, value]) => (
                            <div key={label} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{label}</p>
                                <p className="mt-2 text-sm text-slate-200">{value}</p>
                            </div>
                        ))}
                    </div>
                </motion.aside>
            </motion.div>
        </section>
    )
}
