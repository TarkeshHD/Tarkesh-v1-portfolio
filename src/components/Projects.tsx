import { useEffect, useRef } from 'react';
import { ExternalLink, Server, Globe, Layers } from 'lucide-react';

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

const projects = [
  {
    icon: Server,
    title: 'CI/CD Pipeline for Django App',
    subtitle: 'End-to-end deployment automation',
    description:
      'Automated full CI/CD pipeline for a Django web application using Jenkins integrated with GitHub. Built Docker images pushed to Docker Hub, then deployed on Kubernetes for scalability and high availability on AWS cloud infrastructure.',
    tags: ['Jenkins', 'Docker', 'Kubernetes', 'AWS', 'GitHub', 'Django'],
    metrics: [
      { label: 'Deploy Time', value: '~5 min' },
      { label: 'Uptime', value: '99.9%' },
    ],
    color: '#f59e0b',
    accentBg: 'from-amber-500/10 to-transparent',
    backDetail: 'Automated build → test → containerize → push → deploy workflow. Zero-downtime rolling updates via Kubernetes deployments.',
  },
  {
    icon: Globe,
    title: 'Cloud-Enabled Web Infrastructure',
    subtitle: 'AWS networking & DNS architecture',
    description:
      'Designed a secure VPC from scratch with public/private subnets, routing tables, and Internet Gateway. Deployed EC2 with Apache2 hosting a static app from GitHub. Configured Route 53 DNS for seamless domain resolution.',
    tags: ['AWS VPC', 'EC2', 'Route 53', 'Apache2', 'IAM', 'Security Groups'],
    metrics: [
      { label: 'Subnets', value: '4 zones' },
      { label: 'Security', value: 'IAM + SG' },
    ],
    color: '#00d4ff',
    accentBg: 'from-cyan-500/10 to-transparent',
    backDetail: 'Fully isolated VPC with least-privilege IAM roles. Route 53 hosted zone with A records pointing to ELB for HA DNS.',
  },
  {
    icon: Layers,
    title: 'Three-Tier App on EKS',
    subtitle: 'React + Node.js + MongoDB on AWS',
    description:
      'Production-grade three-tier app: React frontend, Node.js backend, MongoDB database. Containerized all layers with Docker, pushed to Amazon ECR, orchestrated on Amazon EKS with Kubernetes namespaces. AWS ALB Ingress for external routing.',
    tags: ['EKS', 'ECR', 'Docker', 'React', 'Node.js', 'MongoDB', 'ALB', 'Kubernetes'],
    metrics: [
      { label: 'Tiers', value: '3-tier' },
      { label: 'Infra', value: 'Cloud-native' },
    ],
    color: '#8b5cf6',
    accentBg: 'from-violet-500/10 to-transparent',
    backDetail: 'Separate namespaces per tier, horizontal pod autoscaling, ALB Ingress Controller for secure traffic routing, ConfigMaps for env management.',
  },
  {
    icon: Layers,
    title: 'Three-Tier App on AKS',
    subtitle: 'React + Node.js + MongoDB on Azure',
    description:
      'Production-grade three-tier app: React frontend, Node.js backend, MongoDB database. Containerized all layers with Docker, pushed to Azure Container Registry, orchestrated on Azure Kubernetes Service with isolated namespaces. Azure Application Gateway Ingress for external routing.',
    tags: ['AKS', 'ACR', 'Docker', 'React', 'Node.js', 'MongoDB', 'App Gateway', 'Kubernetes'],
    metrics: [
      { label: 'Tiers', value: '3-tier' },
      { label: 'Infra', value: 'Cloud-native' },
    ],
    color: '#0078d4',
    accentBg: 'from-sky-500/10 to-transparent',
    backDetail: 'Separate namespaces per tier, Horizontal Pod Autoscaling, Application Gateway Ingress Controller for secure traffic routing, ConfigMaps and Key Vault for env management.',
  },
  {
    icon: Globe,
    title: 'Full-Stack App on Azure PaaS',
    subtitle: 'Static Web Apps + App Service on Azure',
    description:
      'Serverless-style full-stack web app: React frontend hosted on Azure Static Web Apps, Node.js REST API deployed on Azure App Service. Automated CI/CD builds via GitHub Actions with custom domain routing and managed SSL certificates.',
    tags: ['App Service', 'Static Web Apps', 'GitHub Actions', 'React', 'Node.js', 'Azure CDN', 'SSL'],
    metrics: [
      { label: 'Hosting', value: 'Managed' },
      { label: 'Workflow', value: 'CI/CD' },
    ],
    color: '#22d3ee',
    accentBg: 'from-cyan-500/10 to-transparent',
    backDetail: 'Global CDN edge caching for static assets, auto-scaling App Service Plan, staging slots for zero-downtime deployments, and managed identity for secure backend secrets.',
  },
];

export default function Projects() {
  const ref = useReveal();

  return (
    <section id="projects" className="py-24 px-6 bg-slate-900/30">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="section-reveal">
          <div className="text-center mb-16">
            <span className="text-xs text-cyan-400 font-semibold tracking-widest uppercase">Portfolio</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 font-['Space_Grotesk']">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <div className="w-16 h-1 bg-cyan-500 mx-auto mt-4 rounded-full" />
            <p className="text-slate-500 text-sm mt-4">Hover cards to see architecture details</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="card-3d h-96">
                  <div className="card-3d-inner w-full h-full">
                    {/* Front */}
                    <div className={`card-3d-front w-full h-full glass rounded-2xl p-6 flex flex-col bg-gradient-to-br ${p.accentBg}`}>
                      <div className="flex items-start justify-between mb-4">
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center"
                          style={{ backgroundColor: `${p.color}15`, border: `1px solid ${p.color}30` }}
                        >
                          <Icon size={22} style={{ color: p.color }} />
                        </div>
                        <ExternalLink size={14} className="text-slate-600" />
                      </div>

                      <h3 className="text-base font-bold text-white mb-1 font-['Space_Grotesk'] leading-snug">{p.title}</h3>
                      <p className="text-xs font-medium mb-3" style={{ color: p.color }}>{p.subtitle}</p>
                      <p className="text-sm text-slate-400 leading-relaxed flex-1 line-clamp-5">{p.description}</p>

                      {/* Metrics */}
                      <div className="flex gap-3 mt-4">
                        {p.metrics.map((m) => (
                          <div key={m.label} className="flex-1 glass rounded-lg p-2 text-center">
                            <div className="text-xs font-bold" style={{ color: p.color }}>{m.value}</div>
                            <div className="text-xs text-slate-500">{m.label}</div>
                          </div>
                        ))}
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1 mt-3">
                        {p.tags.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="px-1.5 py-0.5 rounded text-xs"
                            style={{ backgroundColor: `${p.color}12`, color: p.color, border: `1px solid ${p.color}25` }}
                          >
                            {t}
                          </span>
                        ))}
                        {p.tags.length > 4 && (
                          <span className="px-1.5 py-0.5 rounded text-xs text-slate-500 bg-slate-800">
                            +{p.tags.length - 4}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Back */}
                    <div
                      className="card-3d-back w-full h-full rounded-2xl p-6 flex flex-col justify-center"
                      style={{ background: `linear-gradient(135deg, ${p.color}15, #050d1a)`, border: `1px solid ${p.color}40` }}
                    >
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5"
                        style={{ backgroundColor: `${p.color}20`, border: `1px solid ${p.color}40` }}
                      >
                        <Icon size={20} style={{ color: p.color }} />
                      </div>
                      <h3 className="text-base font-bold text-white mb-3 font-['Space_Grotesk']">{p.title}</h3>
                      <p className="text-sm text-slate-300 leading-relaxed mb-6">{p.backDetail}</p>

                      <div className="flex flex-wrap gap-1.5">
                        {p.tags.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-1 rounded-lg text-xs font-medium"
                            style={{ backgroundColor: `${p.color}20`, color: p.color }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
