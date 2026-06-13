import { useEffect } from 'react'

type Props = {
    title: string
    description: string
    image: string
    url: string
    type?: 'website' | 'article'
}

export default function SEOHead({ title, description, image, url, type = 'website' }: Props) {
    useEffect(() => {
        document.title = title

        const canonicalUrl = new URL(url, window.location.origin).toString()
        const imageUrl = new URL(image, window.location.origin).toString()

        document.documentElement.lang = 'es'

        const entries: Array<[string, string, string]> = [
            ['name', 'description', description],
            ['property', 'og:title', title],
            ['property', 'og:description', description],
            ['property', 'og:image', imageUrl],
            ['property', 'og:url', canonicalUrl],
            ['property', 'og:site_name', 'ruisuhq'],
            ['property', 'og:type', type],
            ['name', 'twitter:card', 'summary_large_image'],
            ['name', 'twitter:title', title],
            ['name', 'twitter:description', description],
            ['name', 'twitter:image', imageUrl],
            ['name', 'author', 'Luis Gerardo Briceño Caguado'],
        ]

        for (const [attr, name, value] of entries) {
            const selector = `meta[${attr}="${name}"]`
            let meta = document.head.querySelector(selector) as HTMLMetaElement | null
            if (!meta) {
                meta = document.createElement('meta')
                meta.setAttribute(attr, name)
                document.head.appendChild(meta)
            }
            meta.setAttribute('content', value)
        }

        const existingCanonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
        const canonical = existingCanonical ?? document.createElement('link')
        canonical.setAttribute('rel', 'canonical')
        canonical.setAttribute('href', canonicalUrl)
        if (!existingCanonical) {
            document.head.appendChild(canonical)
        }

        const jsonLdId = 'portfolio-person-jsonld'
        let script = document.head.querySelector(`#${jsonLdId}`) as HTMLScriptElement | null
        if (!script) {
            script = document.createElement('script')
            script.id = jsonLdId
            script.type = 'application/ld+json'
            document.head.appendChild(script)
        }

        script.textContent = JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Luis Gerardo Briceño Caguado',
            alternateName: 'ruisuhq',
            url: canonicalUrl,
            image: imageUrl,
            sameAs: ['https://github.com/ruisuhq', 'https://www.linkedin.com/in/ruisuhq/'],
            jobTitle: 'Student / Full-stack Developer',
        })

        const websiteJsonLdId = 'portfolio-website-jsonld'
        let websiteScript = document.head.querySelector(`#${websiteJsonLdId}`) as HTMLScriptElement | null
        if (!websiteScript) {
            websiteScript = document.createElement('script')
            websiteScript.id = websiteJsonLdId
            websiteScript.type = 'application/ld+json'
            document.head.appendChild(websiteScript)
        }

        websiteScript.textContent = JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'ruisuhq Portfolio',
            url: canonicalUrl,
            description,
            inLanguage: 'es-ES',
        })
    }, [description, image, title, type, url])

    return null
}
