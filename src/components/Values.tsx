import { motion, useReducedMotion } from 'framer-motion'
import { Braces, Layers, PackageCheck, Sprout } from 'lucide-react'
import { values } from '../data/values'
import { fadeUp, stagger } from '../lib/motion'

const iconMap = {
    layers: Layers,
    sprout: Sprout,
    braces: Braces,
    'package-check': PackageCheck,
}

export default function Values() {
    const reduce = useReducedMotion()

    return (
        <section id="values" className="mt-12">
            <h2 className="section-title">Values / Engineering Philosophy</h2>
            <p className="section-copy">Cómo pienso la ingeniería: claridad, disciplina, curiosidad y software útil que se pueda mantener.</p>

            <motion.div className="mt-6 grid gap-4 md:grid-cols-2" initial={reduce ? false : 'hidden'} whileInView={reduce ? undefined : 'visible'} viewport={{ once: true, amount: 0.2 }} variants={stagger}>
                {values.map((value) => {
                    const Icon = iconMap[value.icon as keyof typeof iconMap]
                    return (
                        <motion.article key={value.id} variants={fadeUp} className="glass rounded-[1.5rem] p-5">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-accent">
                                <Icon size={20} />
                            </div>
                            <h3 className="mt-4 text-lg font-semibold text-white">{value.title}</h3>
                            <p className="mt-2 text-sm leading-7 text-slate-300">{value.description}</p>
                        </motion.article>
                    )
                })}
            </motion.div>
        </section>
    )
}
