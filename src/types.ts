export type Project = {
    id: string
    title: string
    slug: string
    shortDescription: string
    longDescription: string
    evidence: string[]
    stack: string[]
    problemSolved: string
    learnings: string[]
    repoUrl?: string
    demoUrl?: string
    videoUrl?: string
    year: number
    featured?: boolean
}

export type ExperienceEntry = {
    id: string
    title: string
    institution: string
    period: string
    description: string
    highlights: string[]
}

export type ValueEntry = {
    id: string
    title: string
    description: string
    icon: string
}
