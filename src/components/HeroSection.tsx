import { useEffect, useRef, useState } from 'react';
import Hero3D from './Hero3D';
import { Github, Linkedin, Mail, Phone, ChevronDown, Terminal, Server, GitBranch } from 'lucide-react';

const roles = ['Cloud & DevOps Engineer', 'AWS Specialist', 'CI/CD Architect', 'Kubernetes Engineer'];

export default function HeroSection() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  const ref = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const current = roles[roleIdx];
    if (!deleting && displayed.length < current.length) {
      ref.current = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
    } else if (!deleting && displayed.length === current.length) {
      ref.current = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      ref.current = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % roles.length);
    }
    return () => { if (ref.current) clearTimeout(ref.current); };
  }, [displayed, deleting, roleIdx]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <Hero3D />

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050d1a]/60 via-transparent to-[#050d1a] z-10" />

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-glow mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-glow" />
          <span className="text-xs text-slate-300 font-medium tracking-wider uppercase">Available for opportunities</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight animate-slide-in-up font-['Space_Grotesk']">
          Tarkesh <span className="text-gradient">H D</span>
        </h1>

        <div className="h-12 flex items-center justify-center mb-6">
          <span className="text-xl md:text-2xl text-cyan-300 font-semibold typewriter glow-cyan-text">
            {displayed}
          </span>
        </div>

        <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in">
          Building scalable cloud infrastructure with AWS &amp; Azure. Automating deployments with
          CI/CD pipelines, Docker, and Kubernetes. Turning complexity into elegant automation.
        </p>

        {/* Quick stats */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {[
            { icon: Server, label: 'AWS & Azure', sub: 'Multi-cloud' },
            { icon: GitBranch, label: 'CI/CD Pipelines', sub: 'Jenkins · GitHub Actions' },
            { icon: Terminal, label: 'IaC', sub: 'Terraform · CloudFormation' },
          ].map(({ icon: Icon, label, sub }) => (
            <div key={label} className="glass rounded-xl px-5 py-3 flex items-center gap-3 glass-hover animate-slide-in-up">
              <Icon size={18} className="text-cyan-400 shrink-0" />
              <div className="text-left">
                <div className="text-sm font-semibold text-white">{label}</div>
                <div className="text-xs text-slate-400">{sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <a
            href="#projects"
            className="px-7 py-3 rounded-xl font-semibold text-sm bg-cyan-500 text-slate-900 hover:bg-cyan-400 transition-all duration-200 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/40 hover:-translate-y-1"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-7 py-3 rounded-xl font-semibold text-sm glass border-glow text-cyan-400 hover:bg-cyan-500/10 transition-all duration-200 hover:-translate-y-1"
          >
            Get In Touch
          </a>
        </div>

        {/* Social links */}
        <div className="flex justify-center gap-4">
          {[
            { icon: Github, href: 'https://github.com/TarkeshHD', label: 'GitHub' },
            { icon: Linkedin, href: 'https://www.linkedin.com/in/tarkesh-hd-4bb729261', label: 'LinkedIn' },
            { icon: Mail, href: 'mailto:tarkeshhd014@gmail.com', label: 'Email' },
            { icon: Phone, href: 'tel:+918861674174', label: 'Phone' },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="w-10 h-10 rounded-full glass border border-slate-700 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-all duration-200 hover:-translate-y-1"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <ChevronDown size={24} className="text-cyan-500/50" />
      </div>
    </section>
  );
}
