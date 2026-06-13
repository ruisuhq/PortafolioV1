import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react'
import { publicUrl } from '../lib/publicUrl'

export default function Contact() {
    return (
        <section id="contact" className="mt-12 rounded-[1.75rem] border border-white/10 bg-white/5 p-6 sm:p-8">
            <h2 className="section-title">Contact</h2>
            <p className="section-copy">Si quieres colaborar, contratarme, revisar mi CV o conversar sobre software, estos canales son los más directos. También puedo compartir contexto técnico de cualquiera de los proyectos mostrados aquí.</p>

            <div className="mt-6 flex flex-wrap gap-3">
                <a className="focus-ring inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-slate-950" href="mailto:luis.briceño@example.com">
                    <Mail size={16} /> Email
                </a>
                <a className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white" href="https://github.com/ruisuhq" target="_blank" rel="noreferrer">
                    <Github size={16} /> GitHub
                </a>
                <a className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white" href="https://www.linkedin.com/in/ruisuhq/" target="_blank" rel="noreferrer">
                    <Linkedin size={16} /> LinkedIn
                </a>
                <a className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white" href={publicUrl('cv.pdf')} download>
                    <MessageCircle size={16} /> CV / Conversar
                </a>
            </div>
        </section>
    )
}
