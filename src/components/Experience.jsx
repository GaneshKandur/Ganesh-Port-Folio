export default function Experience({ items = [] }) {
  if (!items?.length) return null

  return (
    <section id="experience" className="section anchor-offset">
      <div className="container-narrow">
        <div className="text-center">
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Experience
          </h2>
          <p className="text-slate-600 mt-2">Where I’ve worked and what I shipped</p>
        </div>

        <div className="mt-10 relative">
          <div className="space-y-8">
            {items.map((x, i) => {
              const isFirst = i === 0
              const isLast = i === items.length - 1
              return (
                <div key={x.company} className="relative pl-10">
                  {/* top fade segment */}
                  {!isFirst && (
                    <span className="absolute left-[18px] -top-6 h-6 w-px bg-gradient-to-b from-transparent to-slate-300/80" />
                  )}
                  {/* bottom fade segment */}
                  {!isLast && (
                    <span className="absolute left-[18px] top-6 h-8 w-px bg-gradient-to-b from-slate-300/80 to-transparent" />
                  )}
                  {/* dot */}
                  <span className="absolute left-[12px] top-1.5 h-3.5 w-3.5 rounded-full bg-blue-600 ring-4 ring-blue-100 shadow" />
                  {/* card */}
                  <div className="card p-5">
                    <div className="flex flex-wrap items-center gap-x-3">
                      <h3 className="text-xl font-semibold text-slate-900">{x.company}</h3>
                      <span className="text-slate-500">•</span>
                      <div className="text-slate-700">{x.role}</div>
                    </div>
                    <div className="mt-1 text-sm text-slate-500">
                      {x.period} • {x.location}
                    </div>
                    <ul className="mt-3 list-disc pl-5 text-slate-700 space-y-1">
                      {x.bullets.map((b, j) => <li key={j}>{b}</li>)}
                    </ul>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
