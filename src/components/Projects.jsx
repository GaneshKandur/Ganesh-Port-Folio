import { site } from "../data/site"
import { Github } from "lucide-react"

function Tag({ t }) {
  return <span className="badge bg-white border-slate-200">{t}</span>
}

function ProjectCard({ p }) {
  return (
    <a
      href={p.code}
      target="_blank"
      rel="noreferrer"
      className="card overflow-hidden group block transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
      title={`${p.title} — View code on GitHub`}
    >
      <div className="relative overflow-hidden">
        <img
          src={p.image}
          alt={p.title}
          className="h-48 w-full object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        {/* overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition" />
        <div className="absolute bottom-3 left-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-sm font-medium border border-slate-200">
            <Github className="h-4 w-4" /> View Code
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-xl font-semibold text-slate-900">{p.title}</h3>
        <p className="mt-2 text-slate-700">{p.description}</p>
        <div className="mt-3 flex gap-2 flex-wrap">
          {p.tags.slice(0, 4).map((t) => (
            <Tag key={t} t={t} />
          ))}
          {p.tags.length > 4 && (
            <span className="badge bg-white border-slate-200">+{p.tags.length - 4}</span>
          )}
        </div>
        {/* bottom action row – only GitHub (no Live Demo) */}
        <div className="mt-4">
          <span className="btn-light inline-flex items-center gap-2">
            <Github className="h-4 w-4" /> GitHub
          </span>
        </div>
      </div>
    </a>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section anchor-offset">
      <div className="container-narrow">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Featured Projects</h2>
        <p className="mt-2 text-slate-600">A few builds I’m proud of</p>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {site.projects.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
