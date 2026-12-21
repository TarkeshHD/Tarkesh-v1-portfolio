import { useEffect, useRef } from 'react';
import { GraduationCap, Calendar } from 'lucide-react';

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

const education = [
  {
    degree: 'B.E. – Computer Science & Engineering',
    institution: 'Jain Institute of Technology',
    location: 'Davangere, Karnataka',
    period: '2020 – 2024',
    score: 'CGPA: 8.0',
    scoreLabel: 'Grade',
    color: '#00d4ff',
    highlights: ['Cloud Computing', 'Operating Systems', 'Database Management', 'Computer Networks'],
  },
  {
    degree: 'Grade 12 – Science (PCM)',
    institution: 'Vaishnavi Chethana PU College',
    location: 'Davangere, Karnataka',
    period: '2018 – 2020',
    score: '70%',
    scoreLabel: 'Percentage',
    color: '#f59e0b',
    highlights: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science'],
  },
];

export default function Education() {
  const ref = useReveal();

  return (
    <section id="education" className="py-24 px-6 bg-slate-900/30">
      <div className="max-w-4xl mx-auto">
        <div ref={ref} className="section-reveal">
          <div className="text-center mb-16">
            <span className="text-xs text-cyan-400 font-semibold tracking-widest uppercase">Academic Background</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 font-['Space_Grotesk']">
              <span className="text-gradient">Education</span>
            </h2>
            <div className="w-16 h-1 bg-cyan-500 mx-auto mt-4 rounded-full" />
          </div>

          <div className="space-y-6">
            {education.map((edu) => (
              <div key={edu.degree} className="glass rounded-2xl p-6 md:p-8 glass-hover">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div className="flex items-start gap-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${edu.color}15`, border: `1px solid ${edu.color}30` }}
                    >
                      <GraduationCap size={20} style={{ color: edu.color }} />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white font-['Space_Grotesk']">{edu.degree}</h3>
                      <p className="text-sm font-semibold mt-0.5" style={{ color: edu.color }}>{edu.institution}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{edu.location}</p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-2 justify-end">
                      <Calendar size={12} />
                      {edu.period}
                    </div>
                    <div
                      className="px-3 py-1.5 rounded-lg text-xs font-bold"
                      style={{ backgroundColor: `${edu.color}15`, color: edu.color, border: `1px solid ${edu.color}30` }}
                    >
                      {edu.scoreLabel}: {edu.score}
                    </div>
                  </div>
                </div>

                {/* Subjects */}
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {edu.highlights.map((h) => (
                    <span
                      key={h}
                      className="px-2 py-0.5 rounded text-xs text-slate-400 bg-slate-800/50 border border-slate-700/40"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
