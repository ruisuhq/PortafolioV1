import { motion, useReducedMotion } from 'framer-motion'
import { Briefcase, GraduationCap, Users } from 'lucide-react'
import { experience } from '../data/experience'
import { fadeUp, stagger } from '../lib/motion'

const icons = [GraduationCap, Briefcase, Users]

export default function Timeline() {
    const reduce = useReducedMotion()

    return (
        <section id="timeline" className="mt-12">
            <h2 className="section-title">Experience / Highlights</h2>
            <p className="section-copy">Experiencia académica, colaboración técnica y aprendizaje aplicado con foco en fundamentos.</p>

            <motion.div className="mt-6 grid gap-4" initial={reduce ? false : 'hidden'} whileInView={reduce ? undefined : 'visible'} viewport={{ once: true, amount: 0.2 }} variants={stagger}>
                {experience.map((item, index) => {
                    const Icon = icons[index % icons.length]
                    return (
                        <motion.article key={item.id} variants={fadeUp} className="glass grid gap-4 rounded-[1.5rem] p-5 sm:grid-cols-[auto_1fr] sm:items-start">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-accent">
                                <Icon size={20} />
                            </div>
                            <div>
                                <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
                                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em]">{item.period}</span>
                                    <span>{item.institution}</span>
                                </div>
                                <h3 className="mt-3 text-lg font-semibold text-white">{item.title}</h3>
                                <p className="mt-2 text-sm leading-7 text-slate-300">{item.description}</p>
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {item.highlights.map((highlight) => (
                                        <span key={highlight} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200">
                                            {highlight}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.article>
                    )
                })}
            </motion.div>
        </section>
    )
}
