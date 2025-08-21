import { Instagram, Linkedin, Facebook, Github } from "lucide-react"

const SocialLink = ({ href, label, Icon }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    aria-label={label}
    title={label}
    className="social-pill"
  >
    <Icon className="h-5 w-5" />
  </a>
)

export default function Footer() {
  return (
    <footer className="footer-surface text-slate-100 mt-20 relative">
      {/* subtle top divider glow */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
      <div className="container-narrow py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="font-extrabold tracking-wide brand-gradient">KANDUR GANESH</div>

        <div className="flex items-center gap-3">
          {/* Dummy links — replace with your real profiles */}
          <SocialLink href="https://www.instagram.com/ganeshkandur/" label="Instagram" Icon={Instagram} />
          <SocialLink href="https://www.linkedin.com/in/kandurganesh/" label="LinkedIn" Icon={Linkedin} />
          <SocialLink href="https://www.facebook.com/profile.php?id=100011502338180" label="Facebook" Icon={Facebook} />

<SocialLink
  href="https://github.com/GaneshKandur"  // ✅ your real GitHub
  label="GitHub"
  Icon={Github}
/>


        </div>

        <div className="text-sm/6 opacity-80 text-center sm:text-right">
          © 2025 Kandur Ganesh. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
