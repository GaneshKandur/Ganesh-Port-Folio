import { site } from '../data/site'
import { Download } from 'lucide-react'

export default function Nav(){
  const items = [
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#experience", label: "Experience" },
    { href: "#contact", label: "Contact" },
  ]

  return (
    <header className="sticky top-0 z-50 nav-glass">
      <nav className="container-narrow h-16 flex items-center justify-between relative">
        <a href="#" className="flex items-center gap-3">
          <span className="font-black text-lg tracking-tight brand-gradient">{site.initials}</span>
          {/* Unique line about you */}
          <span className="hidden md:inline text-xs text-slate-700">{site.tagline}</span>
        </a>

        <div className="hidden sm:flex items-center gap-6">
          {items.map(it => (
            <a key={it.href} href={it.href} className="text-slate-700 hover:text-slate-900">
              {it.label}
            </a>
          ))}
          <a href={`${import.meta.env.BASE_URL}resume.pdf`} download className="btn-hologram">
            <Download className="h-4 w-4" />
            Resume
            <span className="spark" />
          </a>
        </div>

        <div className="gradient-divider" />
      </nav>
    </header>
  )
}
