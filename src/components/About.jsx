import { site } from '../data/site'

export default function About(){
  return (
    <section id="about" className="section anchor-offset">
      <div className="container-narrow">
        <div className="text-center">
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">About Me</h2>
          <p className="mt-4 max-w-3xl mx-auto text-slate-700">{site.aboutIntro}</p>
        </div>

        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <div className="card p-5">
            <h3 className="text-lg font-semibold">What I bring</h3>
            <ul className="mt-3 list-disc pl-5 text-slate-700 space-y-1">
              {site.bringToTable.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          </div>
          <div className="card p-5">
            <h3 className="text-lg font-semibold">Technical proficiency</h3>
            <ul className="mt-3 list-disc pl-5 text-slate-700 space-y-1">
              {site.proficiency.map((p, i) => <li key={i}>{p}</li>)}
            </ul>
          </div>
        </div>

        <div className="mt-6 card p-5">
          <h3 className="text-lg font-semibold">Beyond code</h3>
          <ul className="mt-3 list-disc pl-5 text-slate-700 space-y-1">
            {site.beyondCode.map((x, i) => <li key={i}>{x}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
