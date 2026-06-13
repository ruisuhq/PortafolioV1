import type { Variants } from 'framer-motion'

export const fadeUp: Variants = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

export const stagger: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
}

export const cardHover = {
    scale: 1.02,
    y: -4,
    transition: { duration: 0.2, ease: 'easeOut' },
}
