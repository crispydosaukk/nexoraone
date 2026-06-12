'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const problems = [
  {
    icon: 'FolderOpenIcon',
    text: 'Compliance documents scattered across folders and shared drives',
  },
  {
    icon: 'ClockIcon',
    text: 'Certifications expiring unnoticed — discovered only during audits',
  },
  {
    icon: 'EyeSlashIcon',
    text: 'No real-time visibility across sites, regions, or business units',
  },
  {
    icon: 'ClipboardDocumentListIcon',
    text: 'Manual compliance tracking via spreadsheets and email chains',
  },
  {
    icon: 'ExclamationTriangleIcon',
    text: 'Missed deadlines, failed audits, and regulatory penalties',
  },
  {
    icon: 'UserGroupIcon',
    text: 'No accountability trail — unclear who owns which obligation',
  },
  {
    icon: 'Square3Stack3DIcon',
    text: 'Multiple disconnected systems that never talk to each other',
  },
];

export default function ProblemSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll<HTMLElement>('.problem-card');
            cards.forEach((card, i) => {
              card.style.transitionDelay = `${i * 80}ms`;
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
    <section ref={sectionRef} className="py-24 px-6 bg-background" id="problem">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-end">
          <div>
            <div className="section-label">
              <Icon name="SignalSlashIcon" size={14} />
              The Problem
            </div>
            <h2 className="text-section-title font-black text-foreground">
              Compliance chaos is costing your organization.
            </h2>
          </div>
          <div className="flex flex-col justify-end gap-4">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Most enterprises manage compliance across 7+ disconnected systems. The result is risk exposure, regulatory penalties, and wasted operational capacity.
            </p>
            <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-100">
              <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                <Icon name="FireIcon" size={20} className="text-red-500" />
              </div>
              <p className="text-sm font-semibold text-red-700">
                Result: Higher risk, increased costs, and compliance failures.
              </p>
            </div>
          </div>
        </div>

        {/* Problem Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {problems.map((problem, i) => (
            <div
              key={i}
              className="problem-card opacity-100 light-card p-5 flex items-start gap-4 hover-lift"
            >
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                <Icon name={problem.icon as Parameters<typeof Icon>[0]['name']} size={20} className="text-primary" />
              </div>
              <p className="text-sm font-medium text-foreground leading-snug">{problem.text}</p>
            </div>
          ))}

          {/* Consequence card — spans remaining space */}
          <div className="problem-card opacity-100 sm:col-span-2 lg:col-span-1 rounded-xl p-6 flex flex-col justify-between"
            style={{ background: 'linear-gradient(135deg, var(--primary) 0%, #0F2A48 100%)', border: '1px solid rgba(200,150,90,0.2)' }}>
            <Icon name="ShieldExclamationIcon" size={32} className="text-accent mb-4" />
            <div>
              <p className="text-white font-bold text-lg leading-snug mb-2">
                Without a unified platform, you're flying blind.
              </p>
              <p className="text-white/50 text-sm">Every disconnected system is a compliance gap waiting to become a liability.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}