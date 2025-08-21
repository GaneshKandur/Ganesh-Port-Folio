import { site } from '../data/site'
import { Mail, Phone, MapPin, Send } from 'lucide-react'

async function handleSubmit(e){
  e.preventDefault()
  const endpoint = site.contact?.formEndpoint
  if(!endpoint){ alert("Set your Formspree endpoint in src/data/site.js."); return }
  const res = await fetch(endpoint, {
    method: "POST",
    body: new FormData(e.currentTarget),
    headers: { "Accept": "application/json" }
  })
  if(res.ok){ alert("Thanks! Your message was sent."); e.currentTarget.reset() }
  else { alert("Sorry, something went wrong.") }
}

const InfoRow = ({icon:Icon, title, value, href}) => (
  <a href={href} className="info-card group">
    <span className="orb grid place-items-center text-white/95">
      <Icon className="h-5 w-5 drop-shadow" />
    </span>
    <div>
      <div className="font-semibold">{title}</div>
      <div className="text-slate-600 group-hover:text-slate-900 transition">{value}</div>
    </div>
  </a>
)

const Label = ({children}) => (
  <span className="chip-label">{children}</span>
)

export default function Contact(){
  return (
    <section id="contact" className="section anchor-offset relative">
      <div className="container-narrow">
        <h2 className="text-4xl font-extrabold tracking-tight text-slate-900">Let's Work Together</h2>
        <p className="mt-2 text-slate-600">Have a project in mind? I'd love to hear from you.</p>

        <div className="mt-8 grid lg:grid-cols-2 gap-10">
          {/* Left — premium info rows */}
          <div className="space-y-4">
            <InfoRow icon={Mail}  title="Email"    value={site.email}   href={`mailto:${site.email}`} />
            <InfoRow icon={Phone} title="Phone"    value={site.phone}   href={`tel:${site.phone}`} />
            <InfoRow icon={MapPin} title="Location" value={site.location} />
            <div className="text-sm text-slate-500"><span className="font-medium text-slate-700">Avg. response time:</span> under 24 hours</div>
          </div>

          {/* Right — glass form */}
          <div className="contact-card">
            <form onSubmit={handleSubmit} className="grid gap-4 grid-cols-1 sm:grid-cols-2">
              <label className="block">
                <Label>Name *</Label>
                <input name="name" required className="input-modern" />
              </label>
              <label className="block">
                <Label>Email *</Label>
                <input name="email" type="email" required className="input-modern" />
              </label>
              <label className="block sm:col-span-2">
                <Label>Subject *</Label>
                <input name="subject" required className="input-modern" />
              </label>
              <label className="block sm:col-span-2">
                <Label>Message *</Label>
                <textarea name="message" required rows="6" className="input-modern resize-y" />
              </label>
              <button className="btn-hologram sm:col-span-2 justify-self-start">
                <Send className="h-4 w-4" /> Send Message
                <span className="spark" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
