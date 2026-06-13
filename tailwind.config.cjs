module.exports = {
    content: ['./index.html', './src/**/*.{ts,tsx,js,jsx,mdx}'],
    theme: {
        extend: {
            colors: {
                bg: '#0b1020',
                surface: '#111a2e',
                surface2: '#18233b',
                accent: '#39d0ff',
                accent2: '#7c6cff',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            boxShadow: {
                glow: '0 0 0 1px rgba(57, 208, 255, 0.12), 0 24px 80px rgba(0, 0, 0, 0.35)',
            },
            backgroundImage: {
                grid:
                    'linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)',
            },
            backgroundSize: {
                grid: '32px 32px',
            },
        },
    },
    darkMode: 'class',
    plugins: [],
}
