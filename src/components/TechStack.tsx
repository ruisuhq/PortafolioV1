import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, stagger } from '../lib/motion'

const stackGroups = [
    {
        title: 'Languages',
        items: ['Python', 'C', 'C++', 'Dart', 'HTML', 'CSS', 'SQL', 'C#'],
    },
    {
        title: 'Frameworks & Tools',
        items: ['Flutter', 'Django', 'Flask', 'Qt/PySide', 'Bootstrap', 'Git', 'Unity'],
    },
    {
        title: 'Knowledge',
        items: ['Data Structures', 'Algorithms', 'OOP', 'MVC', 'REST APIs', 'Client-Server', 'Modular Design'],
    },
]

export default function TechStack() {
    const reduce = useReducedMotion()

    return (
        <section className="mt-12">
            <h2 className="section-title">Technical Stack</h2>
            <p className="section-copy">Lenguajes, herramientas y fundamentos que uso para construir software con una base técnica sólida.</p>
            <motion.div className="mt-6 grid gap-4 lg:grid-cols-3" initial={reduce ? false : 'hidden'} whileInView={reduce ? undefined : 'visible'} viewport={{ once: true, amount: 0.2 }} variants={stagger}>
                {stackGroups.map((group) => (
                    <motion.article key={group.title} variants={fadeUp} className="glass rounded-[1.5rem] p-5">
                        <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">{group.title}</h3>
                        <div className="mt-4 flex flex-wrap gap-2">
                            {group.items.map((item) => (
                                <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200">
                                    {item}
                                </span>
                            ))}
                        </div>
                    </motion.article>
                ))}
            </motion.div>
        </section>
    )
}
