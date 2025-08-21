import { site } from '../data/site'
import { Mail, Linkedin, Github } from 'lucide-react'

const icons = { Mail, Linkedin, Github }
const Social = ({label, href, icon}) => {
  const Icon = icons[icon] || Mail
  return (
    <a href={href} className="h-10 w-10 grid place-items-center rounded-full bg-white border border-slate-200 hover:bg-slate-50" target="_blank" rel="noreferrer" aria-label={label}>
      <Icon className="h-5 w-5 text-slate-700" />
    </a>
  )
}

export default function Hero() {
  return (
    <section className="section">
      <div className="container-narrow grid sm:grid-cols-2 gap-10 items-center">
        {/* Left: text */}
        <div>
          <p className="text-slate-600"><span className="inline-flex items-center mr-2">📍</span>{site.location}</p>
          <h1 className="mt-2 text-5xl sm:text-6xl font-extrabold tracking-tight text-slate-900">{site.name}</h1>

          {/* NEW headline */}
          <p className="mt-3 text-lg sm:text-xl text-slate-800">{site.hero.headline}</p>

          {/* Blurb (short) */}
          <p className="mt-4 text-slate-700">{site.hero.blurb}</p>

          <div className="mt-6 flex gap-3">
            <a href="#projects" className="btn-hologram">View My Work <span className="spark" /></a>
            <a href="#contact" className="btn-light">Get In Touch</a>
          </div>

          <div className="mt-6 flex gap-3">
            {site.socials.map(s => <Social key={s.label} {...s} />)}
          </div>
        </div>

        {/* Right: your photo/card stays as you have it */}
        <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-card aspect-[4/3]">
          <img src={site.hero.photo} alt="Developer desk setup" className="absolute inset-0 h-full w-full object-cover" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 via-transparent to-transparent" />
        </div>
      </div>
    </section>
  )
}
