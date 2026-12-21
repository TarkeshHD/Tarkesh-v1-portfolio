import { useEffect, useRef } from 'react';
import { Briefcase, CheckCircle } from 'lucide-react';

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

const experiences = [
  {
    role: 'Cloud and DevOps Engineer',
    company: 'AutoVrse',
    period: 'June 2025 – Present',
    current: true,
    color: '#00d4ff',
    tags: ['GitHub Actions', 'AWS', 'Azure', 'Docker', 'EKS', 'ECR', 'Amplify'],
    highlights: [
      'End-to-end automation via GitHub Actions for multi-cloud deployments (AWS & Azure)',
      'Designed and maintained CI/CD pipelines for frontend and backend, supporting multi-environment deployments',
      'Managed AWS workloads: EC2, IAM, VPC, CodeDeploy, CodePipeline, EKS',
      'Built container workflows using Docker and Amazon ECR for secure image management',
      'Deployed scalable frontends using AWS Amplify and Azure Static Web Apps / App Service',
      'Integrated Azure Front Door and implemented cost-optimization strategies',
      'Security checks, containerization, and multi-environment releases with high reliability',
    ],
  },
  {
    role: 'AWS DevOps Intern',
    company: 'AutoVrse',
    period: 'Jan 2025 – April 2025',
    current: false,
    color: '#f59e0b',
    tags: ['EC2', 'S3', 'ELB', 'Jenkins', 'Docker', 'Kubernetes', 'CloudWatch'],
    highlights: [
      'Deployed and managed apps across dev, test, and prod using EC2, S3, and Elastic Load Balancers',
      'Configured auto-scaling and high availability for application reliability',
      'Implemented monitoring and alerting with CloudWatch, SNS, Prometheus, and Grafana',
      'Built and maintained CI/CD pipelines using Jenkins to automate build, test, and deployment',
      'Containerized applications with Docker; managed Kubernetes deployments and services',
      'Applied IAM best practices and security controls across all AWS resources',
    ],
  },
];

export default function Experience() {
  const ref = useReveal();

  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div ref={ref} className="section-reveal">
          <div className="text-center mb-16">
            <span className="text-xs text-cyan-400 font-semibold tracking-widest uppercase">Career</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 font-['Space_Grotesk']">
              Work <span className="text-gradient">Experience</span>
            </h2>
            <div className="w-16 h-1 bg-cyan-500 mx-auto mt-4 rounded-full" />
          </div>

          <div className="relative pl-12">
            {/* Vertical line */}
            <div className="absolute left-5 top-6 bottom-6 w-0.5 bg-gradient-to-b from-cyan-500 via-cyan-500/40 to-transparent" />

            {experiences.map((exp, i) => (
              <div key={exp.company} className={`relative mb-12 ${i === experiences.length - 1 ? '' : ''}`}>
                {/* Node dot */}
                <div
                  className="absolute -left-7 top-5 w-5 h-5 rounded-full border-2 flex items-center justify-center"
                  style={{ borderColor: exp.color, backgroundColor: `${exp.color}20`, boxShadow: `0 0 12px ${exp.color}60` }}
                >
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: exp.color }} />
                </div>

                <div className="glass rounded-2xl p-6 md:p-8 glass-hover">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Briefcase size={14} style={{ color: exp.color }} />
                        <h3 className="text-lg font-bold text-white font-['Space_Grotesk']">{exp.role}</h3>
                        {exp.current && (
                          <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-semibold" style={{ color: exp.color }}>{exp.company}</p>
                    </div>
                    <span className="text-xs text-slate-400 bg-slate-800/60 px-3 py-1.5 rounded-lg shrink-0">
                      {exp.period}
                    </span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded text-xs font-medium"
                        style={{ backgroundColor: `${exp.color}15`, color: exp.color, border: `1px solid ${exp.color}30` }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-2">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-slate-400 leading-relaxed">
                        <CheckCircle size={14} className="shrink-0 mt-0.5" style={{ color: exp.color }} />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
