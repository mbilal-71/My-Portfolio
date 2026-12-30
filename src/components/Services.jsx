import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { services } from '../data/services';

gsap.registerPlugin(ScrollTrigger);

/* ── Card accent colors per service ───────────────────── */
const serviceColors = {
  frontend: { color: '#3cdefb', bg: 'rgba(60,222,251,0.08)', border: 'rgba(60,222,251,0.22)' },
  backend: { color: '#60A5FA', bg: 'rgba(96,165,250,0.08)', border: 'rgba(96,165,250,0.2)' },
  design: { color: '#34D399', bg: 'rgba(52,211,153,0.08)', border: 'rgba(52,211,153,0.22)' },
  ai: { color: '#20B2AA', bg: 'rgba(32,178,170,0.08)', border: 'rgba(32,178,170,0.22)' },
};
const cardColors = [
  serviceColors.frontend,
  serviceColors.design,
  serviceColors.ai,
  serviceColors.backend,
];

export default function Services() {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.svc-hdr', {
        opacity: 0, y: 24, duration: 0.6, ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: { trigger: '.svc-hdr', start: 'top 88%' },
      });
      gsap.from('.svc-card', {
        opacity: 0, y: 28, duration: 0.55, stagger: 0.08, ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: { trigger: '.svc-grid', start: 'top 85%' },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={ref}
      className="section-spacing"
      style={{ background: 'var(--bg-primary)' }}
    >
      <div className="section-container">

        {/* Header */}
        <div className="svc-hdr mb-12 sm:mb-14">
          <p className="section-label mb-3">Services</p>
          <h2 className="section-heading">
            What I <span className="accent">Deliver</span>
          </h2>
          <p className="section-desc mt-3 max-w-lg">
            From pixel perfect frontends to scalable backends and AI powered systems, here's what I bring to every project.
          </p>
        </div>

        {/* 2×2 Grid */}
        <div className="svc-grid grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {services.map((s, i) => {
            const { color, bg, border } = serviceColors[s.icon] || cardColors[i] || cardColors[0];
            return (
              <div
                key={s.id}
                className="svc-card card relative overflow-hidden group cursor-default flex flex-col justify-between gap-5 h-full"
              >
                {/* Top accent line — reveals on hover */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                  style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
                />

                <div className="flex flex-col gap-4">
                  {/* Content */}
                  <div className="flex flex-col gap-2">
                    <h3
                      className="text-lg sm:text-xl font-semibold"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {s.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {s.description}
                    </p>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/[0.04]">
                  {s.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full text-[0.65rem] font-semibold"
                      style={{
                        background: bg,
                        border: `1px solid ${border}`,
                        color,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
