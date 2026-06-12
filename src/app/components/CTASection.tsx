'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const trustSignals = [
  { icon: 'BuildingOffice2Icon', text: 'Enterprise-grade security' },
  { icon: 'ShieldCheckIcon', text: 'Regulatory compliant' },
  { icon: 'ArrowsPointingOutIcon', text: 'Scales to 10,000 sites' },
  { icon: 'CpuChipIcon', text: 'AI-ready platform' },
];

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const els = entry.target.querySelectorAll<HTMLElement>('.cta-reveal');
            els.forEach((el, i) => {
              el.style.transitionDelay = `${i * 120}ms`;
              el.classList.add('animate-fade-up');
            });
          }
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-24 px-6 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #0B1628 0%, #0F2040 50%, #111827 100%)' }}
    >
      {/* Atmospheric blobs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 blob-primary opacity-30 animate-float" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 blob-secondary opacity-50" />
      <div className="noise-overlay" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Badge */}
        <div className="cta-reveal opacity-100 inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-8"
          style={{ background: 'rgba(200,150,90,0.1)', border: '1px solid rgba(200,150,90,0.25)' }}>
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-widest text-accent">
            Available Now — Limited Onboarding Slots
          </span>
        </div>

        {/* Headline */}
        <h2 className="cta-reveal opacity-100 text-section-title font-black text-white mb-6">
          Ready to unify your compliance operations?
        </h2>

        <p className="cta-reveal opacity-100 text-lg text-white/55 leading-relaxed mb-10 max-w-2xl mx-auto">
          Join enterprises and government organizations already using NexoraOne to eliminate compliance chaos, reduce risk, and gain total operational visibility.
        </p>

        {/* CTAs */}
        <div className="cta-reveal opacity-100 flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <a
            href="mailto:hello@nexoraone.com"
            className="btn-primary text-base py-4 px-9 w-full sm:w-auto justify-center"
          >
            <Icon name="CalendarDaysIcon" size={18} />
            Book an Executive Demo
          </a>
          <a
            href="mailto:hello@nexoraone.com"
            className="btn-outline text-base py-4 px-9 w-full sm:w-auto justify-center"
          >
            <Icon name="EnvelopeIcon" size={18} />
            Contact Sales
          </a>
        </div>

        {/* Trust signals */}
        <div className="cta-reveal opacity-100 flex flex-wrap items-center justify-center gap-6">
          {trustSignals.map((signal) => (
            <div key={signal.text} className="flex items-center gap-2 text-sm text-white/35 font-medium">
              <Icon name={signal.icon as Parameters<typeof Icon>[0]['name']} size={16} className="text-white/25" />
              {signal.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}