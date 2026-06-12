'use client';

import React, { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/AppIcon';

// BENTO GRID AUDIT — ROI Stats (5 cards, 3-col grid):
// Row 1: [col-1: AdminReduction cs-1] [col-2: MissedDeadlines cs-1] [col-3: DocVisibility cs-1]
// Row 2: [col-1–2: AuditSpeed cs-2] [col-3: DecisionMaking cs-1]
// Placed 5/5 cards ✓

const roiStats = [
  {
    stat: '50%',
    label: 'Reduction in compliance administration effort',
    icon: 'ClockIcon',
    color: 'accent',
  },
  {
    stat: '70%',
    label: 'Reduction in missed deadlines and violations',
    icon: 'ExclamationTriangleIcon',
    color: 'accent',
  },
  {
    stat: '90%',
    label: 'Improvement in document visibility and access',
    icon: 'DocumentMagnifyingGlassIcon',
    color: 'accent',
  },
];

const benefits = [
  {
    icon: 'ShieldCheckIcon',
    title: 'Improve Compliance',
    description: 'Reduce violations by up to 70% with automated obligation tracking and proactive alerts.',
  },
  {
    icon: 'BoltIcon',
    title: 'Save Time',
    description: 'Automate manual tracking tasks, freeing your team for higher-value compliance work.',
  },
  {
    icon: 'EyeIcon',
    title: 'Increase Visibility',
    description: 'One source of truth for all compliance data across every site and business unit.',
  },
  {
    icon: 'ArrowTrendingUpIcon',
    title: 'Improve Productivity',
    description: 'Streamlined workflows and automated escalations accelerate issue resolution.',
  },
];

function CountUpNumber({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            const duration = 1800;
            const steps = 60;
            const increment = target / steps;
            let current = 0;
            const timer = setInterval(() => {
              current = Math.min(current + increment, target);
              setCount(Math.floor(current));
              if (current >= target) clearInterval(timer);
            }, duration / steps);
          }
        });
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="font-black text-white">
      {count}{suffix}
    </span>
  );
}

export default function ROISection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll<HTMLElement>('.benefit-card');
            cards.forEach((card, i) => {
              card.style.transitionDelay = `${i * 100}ms`;
              card.classList.add('animate-fade-up');
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="roi" className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label justify-center">
            <Icon name="ChartBarSquareIcon" size={14} />
            Measurable ROI
          </div>
          <h2 className="text-section-title font-black text-foreground mb-5">
            Results your leadership team will notice.
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            NexoraOne delivers quantifiable outcomes from day one. Here&apos;s what organizations consistently report after deployment.
          </p>
        </div>

        {/* ROI Stats Bento — 3-col grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* Row 1: 3 equal cards */}
          {roiStats.map((item, i) => (
            <div
              key={i}
              className="rounded-xl p-8 flex flex-col gap-4 hover-lift"
              style={{
                background: 'linear-gradient(135deg, var(--primary) 0%, #0D2440 100%)',
                border: '1px solid rgba(200,150,90,0.2)',
              }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(200,150,90,0.15)', border: '1px solid rgba(200,150,90,0.2)' }}>
                <Icon name={item.icon as Parameters<typeof Icon>[0]['name']} size={22} className="text-accent" />
              </div>
              <div className="text-5xl md:text-6xl leading-none">
                <CountUpNumber
                  target={parseInt(item.stat)}
                  suffix="%"
                />
              </div>
              <p className="text-white/55 text-sm font-medium leading-snug">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Row 2: 2 cards — AuditSpeed (col-span-2) + DecisionMaking */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          {/* AuditSpeed — col-span-2 */}
          <div
            className="md:col-span-2 rounded-xl p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6 hover-lift"
            style={{
              background: 'linear-gradient(135deg, #0B1628 0%, var(--primary) 100%)',
              border: '1px solid rgba(200,150,90,0.2)',
            }}
          >
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(200,150,90,0.15)', border: '1px solid rgba(200,150,90,0.25)' }}>
              <Icon name="MagnifyingGlassIcon" size={28} className="text-accent" />
            </div>
            <div>
              <div className="text-4xl font-black text-white mb-1">Faster Audits</div>
              <p className="text-white/55 text-sm leading-relaxed">
                Audit preparation time cut dramatically — all documents, obligations, and evidence accessible in seconds, not days. Inspectors get everything they need instantly.
              </p>
            </div>
          </div>

          {/* DecisionMaking */}
          <div
            className="rounded-xl p-8 flex flex-col gap-4 hover-lift"
            style={{
              background: 'linear-gradient(135deg, var(--primary) 0%, #0D2440 100%)',
              border: '1px solid rgba(200,150,90,0.2)',
            }}
          >
            <div className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(200,150,90,0.15)', border: '1px solid rgba(200,150,90,0.2)' }}>
              <Icon name="LightBulbIcon" size={22} className="text-accent" />
            </div>
            <div className="text-4xl font-black text-white leading-none">Smarter</div>
            <p className="text-white/55 text-sm font-medium leading-snug">
              Improved executive decision-making with real-time intelligence and cross-site analytics.
            </p>
          </div>
        </div>

        {/* Business Benefits */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {benefits.map((benefit, i) => (
            <div key={i} className="benefit-card opacity-100 light-card p-6 flex flex-col gap-4 hover-lift card-glow">
              <div className="w-11 h-11 rounded-lg flex items-center justify-center"
                style={{ background: 'rgba(26,58,92,0.08)', border: '1px solid rgba(26,58,92,0.12)' }}>
                <Icon name={benefit.icon as Parameters<typeof Icon>[0]['name']} size={20} className="text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-foreground text-base mb-1.5">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}