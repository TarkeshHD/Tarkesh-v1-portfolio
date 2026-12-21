import { useEffect, useRef } from 'react';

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

const skillCategories = [
  {
    title: 'AWS Services',
    color: '#f59e0b',
    skills: [
      { name: 'EC2 / VPC / IAM', level: 90 },
      { name: 'S3 / EFS / EBS', level: 85 },
      { name: 'EKS / ECS / ECR', level: 82 },
      { name: 'CloudWatch / SNS', level: 80 },
      { name: 'CloudFormation', level: 75 },
      { name: 'Lambda / Amplify', level: 72 },
    ],
  },
  {
    title: 'DevOps & CI/CD',
    color: '#00d4ff',
    skills: [
      { name: 'Jenkins', level: 88 },
      { name: 'GitHub Actions', level: 90 },
      { name: 'Docker', level: 92 },
      { name: 'Kubernetes', level: 85 },
      { name: 'Terraform (Basics)', level: 65 },
      { name: 'Ansible', level: 70 },
    ],
  },
  {
    title: 'Azure Services',
    color: '#0078d4',
    skills: [
      { name: 'Static Web Apps', level: 85 },
      { name: 'App Service', level: 80 },
      { name: 'Azure Front Door', level: 75 },
      { name: 'Azure Storage', level: 82 },
      { name: 'Resource Groups', level: 85 },
      { name: 'Cost Management', level: 78 },
    ],
  },
  {
    title: 'Monitoring & Tools',
    color: '#10b981',
    skills: [
      { name: 'Prometheus / Grafana', level: 78 },
      { name: 'Git / GitHub', level: 92 },
      { name: 'Linux (Ubuntu/RHEL)', level: 88 },
      { name: 'Bash Scripting', level: 75 },
      { name: 'MySQL / MongoDB', level: 70 },
      { name: 'YAML / Groovy', level: 82 },
    ],
  },
];

const techBadges = [
  'AWS', 'Azure', 'Docker', 'Kubernetes', 'Jenkins', 'GitHub Actions',
  'Terraform', 'Ansible', 'CloudFormation', 'Prometheus', 'Grafana',
  'Linux', 'Git', 'Python', 'Bash', 'MySQL', 'MongoDB', 'YAML',
];

function SkillBar({ name, level, color }: { name: string; level: number; color: string }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.width = `${level}%`;
          el.classList.add('animated');
        }
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [level]);

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm text-slate-300">{name}</span>
        <span className="text-xs font-semibold" style={{ color }}>{level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
        <div
          ref={barRef}
          className="h-full rounded-full skill-bar-fill transition-all duration-1000"
          style={{ width: 0, background: `linear-gradient(90deg, ${color}88, ${color})` }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useReveal();

  return (
    <section id="skills" className="py-24 px-6 bg-slate-900/30">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="section-reveal">
          <div className="text-center mb-16">
            <span className="text-xs text-cyan-400 font-semibold tracking-widest uppercase">What I work with</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 font-['Space_Grotesk']">
              Technical <span className="text-gradient">Skills</span>
            </h2>
            <div className="w-16 h-1 bg-cyan-500 mx-auto mt-4 rounded-full" />
          </div>

          {/* Skill grids */}
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-12">
            {skillCategories.map((cat) => (
              <div key={cat.title} className="glass rounded-2xl p-6 glass-hover">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color, boxShadow: `0 0 8px ${cat.color}` }} />
                  <h3 className="text-sm font-bold text-white tracking-wide">{cat.title}</h3>
                </div>
                {cat.skills.map((s) => (
                  <SkillBar key={s.name} name={s.name} level={s.level} color={cat.color} />
                ))}
              </div>
            ))}
          </div>

          {/* Tech badges */}
          <div className="text-center">
            <p className="text-xs text-slate-500 uppercase tracking-widest mb-5">Technologies &amp; Tools</p>
            <div className="flex flex-wrap justify-center gap-2">
              {techBadges.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium glass border border-slate-700/60 text-slate-300 hover:border-cyan-500/50 hover:text-cyan-400 transition-all duration-200 cursor-default"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
