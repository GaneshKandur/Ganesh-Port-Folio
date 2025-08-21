import { site } from '../data/site'
import { Code2, Palette, Database, Globe, Smartphone, Settings } from 'lucide-react'

const colors = ["skill-blue","skill-violet","skill-green","skill-rose"]
const Pill = ({label, i}) => (
  <span className={`skill-pill ${colors[i % colors.length]}`}>{label}</span>
)

const cats = [
  { icon: Code2, label: "Development" },
  { icon: Palette, label: "Design" },
  { icon: Database, label: "Backend" },
  { icon: Globe, label: "Web" },
  { icon: Smartphone, label: "Mobile" },
  { icon: Settings, label: "Tools" },
]

export default function Skills(){
  return (
    <section id="skills" className="section anchor-offset">
      <div className="container-narrow">
        <div className="text-center">
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Skills &amp; Expertise
          </h2>
          <p className="text-slate-600 mt-2">Technologies and tools I work with to bring ideas to life</p>
        </div>

        {/* Bigger, bolder skill pills */}
        <div className="mt-7 flex flex-wrap gap-3">
          {site.skills.map((s, i) => <Pill key={s} label={s} i={i} />)}
        </div>

        {/* Category cards */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {cats.map(c => (
            <div key={c.label} className="card py-7 text-center hover:shadow-md transition">
              <c.icon className="mx-auto h-7 w-7 text-slate-500" />
              <div className="mt-2 font-medium">{c.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
