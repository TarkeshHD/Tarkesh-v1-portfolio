import { Cloud, Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/60 py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center">
            <Cloud size={14} className="text-cyan-400" />
          </div>
          <span className="text-sm font-bold text-white font-['Space_Grotesk']">
            Tarkesh <span className="text-cyan-400">H D</span>
          </span>
        </div>

        <p className="text-xs text-slate-500 text-center">
          &copy; {year} Tarkesh H D · Cloud &amp; DevOps Engineer
        </p>

        <div className="flex gap-3">
          {[
            { icon: Github, href: 'https://github.com/TarkeshHD', label: 'GitHub' },
            { icon: Linkedin, href: 'https://www.linkedin.com/in/tarkesh-hd-4bb729261', label: 'LinkedIn' },
            { icon: Mail, href: 'mailto:tarkeshhd014@gmail.com', label: 'Email' },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="w-8 h-8 rounded-lg glass border border-slate-700 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-all"
            >
              <Icon size={14} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
