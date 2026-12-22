import { useEffect, useRef } from 'react';
import { User, MapPin, GraduationCap, Briefcase } from 'lucide-react';

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('visible'); },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

const highlights = [
  { icon: Briefcase, label: '2 Years Experience', sub: 'AWS & Azure' },
  { icon: MapPin, label: 'Bangalore, India', sub: 'Open to remote' },
  { icon: GraduationCap, label: 'B.E. CSE', sub: 'JIT, Davangere · CGPA 8' },
  { icon: User, label: 'Quick Learner', sub: 'Team collaborator' },
];

export default function About() {
  const ref = useReveal();

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="section-reveal">
          {/* Section header */}
          <div className="text-center mb-16">
            <span className="text-xs text-cyan-400 font-semibold tracking-widest uppercase">Who I am</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 font-['Space_Grotesk']">
              About <span className="text-gradient">Me</span>
            </h2>
            <div className="w-16 h-1 bg-cyan-500 mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: profile photo with orbital rings */}
            <div className="flex justify-center">
              <div className="relative w-72 h-72">
                {/* Rotating rings */}
                <div
                  className="absolute inset-0 rounded-full border border-cyan-500/25"
                  style={{ animation: 'spin 12s linear infinite' }}
                />
                <div
                  className="absolute inset-3 rounded-full border border-cyan-500/15"
                  style={{ animation: 'spin 8s linear infinite reverse' }}
                />
                <div
                  className="absolute inset-6 rounded-full border border-cyan-400/20"
                  style={{ animation: 'spin 16s linear infinite' }}
                />

                {/* Profile photo */}
                <div className="absolute inset-10 rounded-full overflow-hidden border-2 border-cyan-500/40"
                  style={{ boxShadow: '0 0 30px rgba(0,212,255,0.25), 0 0 60px rgba(0,212,255,0.1)' }}
                >
                  <img
                    src={`${import.meta.env.BASE_URL}image.png`}
                    alt="Tarkesh H D"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Experience badge */}
                <div
                  className="absolute -bottom-2 left-1/2 -translate-x-1/2 glass border-glow rounded-xl px-4 py-2 flex items-center gap-2 whitespace-nowrap"
                  style={{ boxShadow: '0 4px 20px rgba(0,212,255,0.2)' }}
                >
                  <div className="text-lg font-bold text-gradient font-['Space_Grotesk']">2</div>
                  <div className="text-xs text-slate-400 leading-tight">Years<br/>Experience</div>
                </div>

                {/* Orbiting tech badges */}
                {['AWS', 'K8s', 'Docker', 'CI/CD'].map((tech, i) => {
                  const angle = (i * 360) / 4 - 45;
                  const rad = (angle * Math.PI) / 180;
                  const x = 50 + 46 * Math.cos(rad);
                  const y = 50 + 46 * Math.sin(rad);
                  return (
                    <div
                      key={tech}
                      className="absolute text-xs font-bold text-cyan-400 glass rounded-lg px-2 py-1 border border-cyan-500/30 animate-float"
                      style={{
                        left: `${x}%`,
                        top: `${y}%`,
                        transform: 'translate(-50%, -50%)',
                        animationDelay: `${i * 0.5}s`,
                      }}
                    >
                      {tech}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: text + highlights */}
            <div>
              <p className="text-slate-300 text-base leading-relaxed mb-6">
                Cloud &amp; DevOps Engineer with hands-on experience building and automating cloud infrastructure
                on <span className="text-cyan-400 font-medium">AWS</span> and <span className="text-cyan-400 font-medium">Azure</span>.
                Passionate about turning manual processes into fully automated, reliable pipelines.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                Experienced across the full DevOps lifecycle — from containerizing applications with Docker and
                orchestrating them on Kubernetes, to building CI/CD pipelines with Jenkins and GitHub Actions,
                and monitoring with CloudWatch, Prometheus, and Grafana. Always learning, always optimizing.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {highlights.map(({ icon: Icon, label, sub }) => (
                  <div key={label} className="glass rounded-xl p-4 flex items-start gap-3 glass-hover">
                    <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0">
                      <Icon size={16} className="text-cyan-400" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{label}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
