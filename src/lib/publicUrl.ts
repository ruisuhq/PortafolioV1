const baseUrl = new URL(import.meta.env.BASE_URL, window.location.origin)

export function publicUrl(path: string) {
    const normalizedPath = path.startsWith('/') ? path.slice(1) : path
    return new URL(normalizedPath, baseUrl).toString()
}