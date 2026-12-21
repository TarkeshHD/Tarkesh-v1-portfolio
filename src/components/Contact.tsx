import { useEffect, useRef, useState } from 'react';
import { Mail, Phone, Github, Linkedin, Send, MapPin, CheckCircle } from 'lucide-react';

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

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'tarkeshhd014@gmail.com', href: 'mailto:tarkeshhd014@gmail.com', color: '#00d4ff' },
  { icon: Phone, label: 'Phone', value: '+91 88616 74174', href: 'tel:+918861674174', color: '#10b981' },
  { icon: MapPin, label: 'Location', value: 'Bangalore, Karnataka, India', href: '#', color: '#f59e0b' },
];

const socials = [
  { icon: Github, label: 'GitHub', href: 'https://github.com/TarkeshHD', color: '#e2e8f0' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/tarkesh-hd-4bb729261', color: '#0ea5e9' },
  { icon: Mail, label: 'Email', href: 'mailto:tarkeshhd014@gmail.com', color: '#00d4ff' },
];

export default function Contact() {
  const ref = useReveal();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="section-reveal">
          <div className="text-center mb-16">
            <span className="text-xs text-cyan-400 font-semibold tracking-widest uppercase">Let's Connect</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 font-['Space_Grotesk']">
              Get In <span className="text-gradient">Touch</span>
            </h2>
            <div className="w-16 h-1 bg-cyan-500 mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left: info */}
            <div>
              <p className="text-slate-300 text-base leading-relaxed mb-8">
                Open to full-time Cloud &amp; DevOps roles, freelance projects, and collaborations.
                Whether you have a cloud architecture challenge or need automation expertise — let's talk!
              </p>

              <div className="space-y-4 mb-8">
                {contactInfo.map(({ icon: Icon, label, value, href, color }) => (
                  <a
                    key={label}
                    href={href}
                    className="flex items-center gap-4 glass rounded-xl p-4 glass-hover group"
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-all"
                      style={{ backgroundColor: `${color}15`, border: `1px solid ${color}30` }}
                    >
                      <Icon size={16} style={{ color }} />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 uppercase tracking-wide">{label}</div>
                      <div className="text-sm text-slate-200 group-hover:text-cyan-400 transition-colors">{value}</div>
                    </div>
                  </a>
                ))}
              </div>

              {/* Socials */}
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-widest mb-3">Find me on</p>
                <div className="flex gap-3">
                  {socials.map(({ icon: Icon, label, href, color }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className="w-11 h-11 rounded-xl glass border border-slate-700 flex items-center justify-center hover:-translate-y-1 transition-all duration-200"
                      style={{ ['--hover-color' as string]: color }}
                    >
                      <Icon size={16} style={{ color }} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: form */}
            <div className="glass rounded-2xl p-6 md:p-8">
              {sent ? (
                <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                  <CheckCircle size={48} className="text-emerald-400 mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-slate-400 text-sm">Thanks for reaching out. I'll get back to you soon.</p>
                  <button
                    onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }); }}
                    className="mt-6 px-5 py-2 rounded-lg text-sm glass border border-slate-700 text-slate-300 hover:text-cyan-400 transition-colors"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs text-slate-400 uppercase tracking-wide mb-2">Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 uppercase tracking-wide mb-2">Email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="your@email.com"
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 uppercase tracking-wide mb-2">Message</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me about your project or opportunity..."
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-cyan-500 text-slate-900 hover:bg-cyan-400 transition-all duration-200 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/40 hover:-translate-y-0.5"
                  >
                    <Send size={16} />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
