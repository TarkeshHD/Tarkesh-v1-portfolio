import { useEffect, useRef } from 'react';
import { Award } from 'lucide-react';

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('visible'); },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

const certs = [
  { name: 'AWS Solutions Architect', issuer: 'MicroDegree', color: '#f59e0b', icon: '☁' },
  { name: 'DevOps Engineer', issuer: 'MicroDegree', color: '#00d4ff', icon: '⚙' },
  { name: 'Solutions Architecture Simulation', issuer: 'Amazon Web Services', color: '#ff9900', icon: '🏗' },
  { name: 'Data Mining', issuer: 'NPTEL', color: '#10b981', icon: '📊' },
  { name: 'SQL & Java Certification', issuer: 'HackerRank', color: '#00ea64', icon: '💻' },
  { name: 'Python Programming', issuer: 'Great Learning', color: '#3b82f6', icon: '🐍' },
  { name: 'DevOps Intern', issuer: 'AutoVrse', color: '#8b5cf6', icon: '🚀' },
];

export default function Certifications() {
  const ref = useReveal();

  return (
    <section id="certifications" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="section-reveal">
          <div className="text-center mb-16">
            <span className="text-xs text-cyan-400 font-semibold tracking-widest uppercase">Credentials</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 font-['Space_Grotesk']">
              Certifications <span className="text-gradient">&amp; Awards</span>
            </h2>
            <div className="w-16 h-1 bg-cyan-500 mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {certs.map((cert) => (
              <div key={cert.name} className="cert-card glass rounded-2xl p-5 cursor-default border border-slate-800/60">
                {/* Badge icon */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0"
                    style={{ backgroundColor: `${cert.color}15`, border: `1px solid ${cert.color}35`, boxShadow: `0 0 15px ${cert.color}20` }}
                  >
                    {cert.icon}
                  </div>
                  <Award size={14} style={{ color: cert.color }} className="shrink-0" />
                </div>

                <h3 className="text-sm font-semibold text-white leading-snug mb-1">{cert.name}</h3>
                <p className="text-xs font-medium" style={{ color: cert.color }}>{cert.issuer}</p>

                {/* Decorative bar */}
                <div className="mt-4 h-0.5 rounded-full" style={{ background: `linear-gradient(90deg, ${cert.color}60, transparent)` }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
