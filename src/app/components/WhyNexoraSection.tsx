'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const differentiators = [
  {
    icon: 'CubeTransparentIcon',
    title: 'Single Platform',
    description: 'Replace 7+ disconnected tools with one unified system. No more data silos, no more manual reconciliation.',
    highlight: 'One system. Zero silos.',
  },
  {
    icon: 'SignalIcon',
    title: 'Real-Time Visibility',
    description: 'Live dashboards, instant alerts, and up-to-the-minute compliance status across every site and obligation.',
    highlight: 'Live. Always current.',
  },
  {
    icon: 'ArrowsPointingOutIcon',
    title: 'Scales 10 → 10,000 Sites',
    description: 'Purpose-built for enterprise scale. Onboard new sites in minutes, not months. Grows with your organization.',
    highlight: 'Built for enterprise.',
  },
  {
    icon: 'SparklesIcon',
    title: 'Future Ready',
    description: 'Built for AI integration, advanced analytics, and enterprise growth. Your compliance platform for the next decade.',
    highlight: 'AI-ready infrastructure.',
  },
];

const competitors = [
  { feature: 'Unified Platform', nexora: true, others: false },
  { feature: 'Real-Time Compliance Alerts', nexora: true, others: false },
  { feature: 'Multi-Site Scalability', nexora: true, others: false },
  { feature: 'Document + Task + Compliance', nexora: true, others: false },
  { feature: 'Executive Reporting Built-in', nexora: true, others: false },
  { feature: 'AI & Analytics Ready', nexora: true, others: false },
];

export default function WhyNexoraSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll<HTMLElement>('.why-card');
            cards.forEach((card, i) => {
              card.style.transitionDelay = `${i * 110}ms`;
              card.classList.add('animate-fade-up');
            });
          }
        });
      },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="why" className="py-24 px-6 gradient-dark-section">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-end">
          <div>
            <div className="section-label">
              <Icon name="StarIcon" size={14} />
              Why NexoraOne
            </div>
            <h2 className="text-section-title font-black text-white">
              Built differently.<br />
              <span className="gradient-accent-text">Designed for enterprise.</span>
            </h2>
          </div>
          <p className="text-lg text-white/50 leading-relaxed lg:text-right">
            Most compliance tools solve one problem. NexoraOne solves all of them — in a single, scalable platform designed for the complexity of modern enterprise operations.
          </p>
        </div>

        {/* Differentiator Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {differentiators.map((item, i) => (
            <div key={i} className="why-card opacity-100 dark-card p-7 flex flex-col gap-5">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(200,150,90,0.12)', border: '1px solid rgba(200,150,90,0.2)' }}>
                <Icon name={item.icon as Parameters<typeof Icon>[0]['name']} size={22} className="text-accent" />
              </div>
              <div className="flex flex-col gap-2 flex-1">
                <h3 className="font-bold text-white text-lg leading-snug">{item.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{item.description}</p>
              </div>
              <div className="pt-4 border-t border-white/8">
                <span className="text-xs font-bold text-accent uppercase tracking-wider">{item.highlight}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* NexoraOne column */}
          <div className="why-card opacity-100 rounded-2xl overflow-hidden"
            style={{ background: 'linear-gradient(135deg, rgba(26,58,92,0.8) 0%, rgba(11,22,40,0.9) 100%)', border: '1px solid rgba(200,150,90,0.25)' }}>
            <div className="px-7 py-5 border-b border-white/8 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-accent" />
                <span className="font-bold text-white text-lg">NexoraOne</span>
              </div>
              <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full text-accent"
                style={{ background: 'rgba(200,150,90,0.12)', border: '1px solid rgba(200,150,90,0.2)' }}>
                Recommended
              </span>
            </div>
            <div className="p-7 flex flex-col gap-3">
              {competitors.map((row) => (
                <div key={row.feature} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(200,150,90,0.15)' }}>
                    <Icon name="CheckIcon" size={14} className="text-accent" />
                  </div>
                  <span className="text-sm font-medium text-white/80">{row.feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Others column */}
          <div className="why-card opacity-100 rounded-2xl overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="px-7 py-5 border-b border-white/8 flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-white/20" />
              <span className="font-bold text-white/50 text-lg">Traditional Tools</span>
            </div>
            <div className="p-7 flex flex-col gap-3">
              {competitors.map((row) => (
                <div key={row.feature} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(255,255,255,0.05)' }}>
                    <Icon name="XMarkIcon" size={14} className="text-white/25" />
                  </div>
                  <span className="text-sm font-medium text-white/30">{row.feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}