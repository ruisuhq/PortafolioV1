export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-black/20">
            <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-slate-400 sm:px-6 lg:px-8">
                <p>© {new Date().getFullYear()} Luis Gerardo Briceño Caguado · ruisuhq</p>
                <p>Portfolio estático preparado para GitHub Pages, Vercel o Netlify.</p>
            </div>
        </footer>
    )
}
