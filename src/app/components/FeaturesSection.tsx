'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

type FeatureCard = {
  id: string;
  icon: string;
  label: string;
  title: string;
  description: string;
  bullets: string[];
  wide?: boolean;
};

// BENTO GRID AUDIT:
// Array has 7 cards: [ExecutiveDashboard, MultiSite, ComplianceTracker, DocumentMgmt, TaskWorkflow, RealTimeAlerts, ExecutiveReporting]
// Row 1: [col-1–2: ExecutiveDashboard cs-2] [col-3: MultiSite cs-1]
// Row 2: [col-1: ComplianceTracker cs-1] [col-2: DocumentMgmt cs-1] [col-3: TaskWorkflow cs-1]
// Row 3: [col-1–2: RealTimeAlerts cs-2] [col-3: ExecutiveReporting cs-1]
// Placed 7/7 cards ✓

const features: FeatureCard[] = [
  {
    id: 'executive-dashboard',
    icon: 'PresentationChartLineIcon',
    label: 'Command Center',
    title: 'Executive Dashboard',
    description: 'Real-time KPI monitoring with compliance health overview, risk visibility, and operational insights — all in one view.',
    bullets: ['Real-time KPI monitoring', 'Compliance health overview', 'Risk visibility scores', 'Operational insights'],
    wide: true,
  },
  {
    id: 'multi-site',
    icon: 'BuildingOffice2Icon',
    label: 'Multi-Site',
    title: 'Multi-Site Management',
    description: 'Site profiles, health monitoring, risk scoring, and performance tracking across every location.',
    bullets: ['Site health monitoring', 'Risk scoring per site', 'Performance benchmarking'],
  },
  {
    id: 'compliance-tracker',
    icon: 'ClipboardDocumentCheckIcon',
    label: 'Compliance',
    title: 'Compliance Tracker',
    description: 'Obligation management with due date tracking, automated reminders, and audit readiness tools.',
    bullets: ['Obligation management', 'Automated reminders', 'Audit readiness'],
  },
  {
    id: 'document-mgmt',
    icon: 'FolderOpenIcon',
    label: 'Documents',
    title: 'Document Control',
    description: 'Centralized smart repository with version control, expiry monitoring, secure access, and full-text search.',
    bullets: ['Version control', 'Expiry monitoring', 'Searchable repository'],
  },
  {
    id: 'task-workflow',
    icon: 'CheckCircleIcon',
    label: 'Tasks',
    title: 'Task & Workflow',
    description: 'Automated task creation, assignment, escalation, and status monitoring to drive accountability.',
    bullets: ['Automated assignment', 'Escalation paths', 'Status monitoring'],
  },
  {
    id: 'real-time-alerts',
    icon: 'BellAlertIcon',
    label: 'Intelligence',
    title: 'Real-Time Alerts',
    description: 'Live notifications for compliance alerts, document expiry, high-risk site warnings, and task reminders — delivered before issues escalate.',
    bullets: ['Compliance alerts', 'Document expiry warnings', 'High-risk site alerts', 'Task reminders'],
    wide: true,
  },
  {
    id: 'executive-reporting',
    icon: 'ChartBarIcon',
    label: 'Reporting',
    title: 'Executive Reporting',
    description: 'Cross-site comparisons, compliance trends, and real-time dashboards for leadership decision-making.',
    bullets: ['Cross-site comparisons', 'Compliance trends', 'Real-time dashboards'],
  },
];

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll<HTMLElement>('.feature-bento-card');
            cards.forEach((card, i) => {
              card.style.transitionDelay = `${i * 90}ms`;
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
    <section ref={sectionRef} id="features" className="py-24 px-6 gradient-dark-section">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label justify-center">
            <Icon name="CpuChipIcon" size={14} />
            The Platform
          </div>
          <h2 className="text-section-title font-black text-white mb-5">
            Everything compliance. One platform.
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto leading-relaxed">
            Seven integrated modules working together to give you complete operational and compliance intelligence.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-auto">
          {/* Row 1 */}
          {/* col-1–2: ExecutiveDashboard (wide) */}
          <div className="feature-bento-card opacity-100 hover-lift card-glow cursor-pointer dark-card p-7 md:col-span-2 flex flex-col gap-5 min-h-[260px]">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: 'rgba(200,150,90,0.15)', border: '1px solid rgba(200,150,90,0.25)' }}>
                  <Icon name="PresentationChartLineIcon" size={24} className="text-accent" />
                </div>
                <div>
                  <span className="text-sm font-bold uppercase tracking-widest text-accent">Command Center</span>
                  <h3 className="text-xl font-bold text-white">Executive Dashboard</h3>
                </div>
              </div>
            </div>
            <p className="text-white/55 leading-relaxed text-sm flex-1">
              Real-time KPI monitoring with compliance health overview, risk visibility, and operational insights — all in one view.
            </p>
            <div className="grid grid-cols-2 gap-2">
              {['Real-time KPI monitoring', 'Compliance health overview', 'Risk visibility scores', 'Operational insights'].map((b) => (
                <div key={b} className="flex items-center gap-2 text-xs text-white/50">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                  {b}
                </div>
              ))}
            </div>
          </div>

          {/* col-3: MultiSite */}
          <div className="feature-bento-card opacity-100 hover-lift card-glow cursor-pointer dark-card p-7 flex flex-col gap-4 min-h-[260px]">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(26,58,92,0.6)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <Icon name="BuildingOffice2Icon" size={24} className="text-white" />
            </div>
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-accent">Multi-Site</span>
              <h3 className="text-xl font-bold text-white mt-0.5">Multi-Site Management</h3>
            </div>
            <p className="text-white/55 text-sm leading-relaxed flex-1">
              Site profiles, health monitoring, risk scoring, and performance tracking across every location.
            </p>
            <div className="flex flex-col gap-1.5">
              {['Site health monitoring', 'Risk scoring per site', 'Performance benchmarking'].map((b) => (
                <div key={b} className="flex items-center gap-2 text-xs text-white/45">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent/60 flex-shrink-0" />
                  {b}
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 */}
          {/* col-1: ComplianceTracker */}
          <div className="feature-bento-card opacity-100 hover-lift card-glow cursor-pointer dark-card p-7 flex flex-col gap-4 min-h-[240px]">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(26,58,92,0.6)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <Icon name="ClipboardDocumentCheckIcon" size={24} className="text-white" />
            </div>
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-accent">Compliance</span>
              <h3 className="text-xl font-bold text-white mt-0.5">Compliance Tracker</h3>
            </div>
            <p className="text-white/55 text-sm leading-relaxed flex-1">
              Obligation management with due date tracking, automated reminders, and audit readiness tools.
            </p>
            <div className="flex flex-col gap-1.5">
              {['Obligation management', 'Automated reminders', 'Audit readiness'].map((b) => (
                <div key={b} className="flex items-center gap-2 text-xs text-white/45">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent/60 flex-shrink-0" />
                  {b}
                </div>
              ))}
            </div>
          </div>

          {/* col-2: DocumentMgmt */}
          <div className="feature-bento-card opacity-100 hover-lift card-glow cursor-pointer dark-card p-7 flex flex-col gap-4 min-h-[240px]">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(26,58,92,0.6)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <Icon name="FolderOpenIcon" size={24} className="text-white" />
            </div>
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-accent">Documents</span>
              <h3 className="text-xl font-bold text-white mt-0.5">Document Control</h3>
            </div>
            <p className="text-white/55 text-sm leading-relaxed flex-1">
              Centralized smart repository with version control, expiry monitoring, secure access, and full-text search.
            </p>
            <div className="flex flex-col gap-1.5">
              {['Version control', 'Expiry monitoring', 'Searchable repository'].map((b) => (
                <div key={b} className="flex items-center gap-2 text-xs text-white/45">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent/60 flex-shrink-0" />
                  {b}
                </div>
              ))}
            </div>
          </div>

          {/* col-3: TaskWorkflow */}
          <div className="feature-bento-card opacity-100 hover-lift card-glow cursor-pointer dark-card p-7 flex flex-col gap-4 min-h-[240px]">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(26,58,92,0.6)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <Icon name="CheckCircleIcon" size={24} className="text-white" />
            </div>
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-accent">Tasks</span>
              <h3 className="text-xl font-bold text-white mt-0.5">Task & Workflow</h3>
            </div>
            <p className="text-white/55 text-sm leading-relaxed flex-1">
              Automated task creation, assignment, escalation, and status monitoring to drive accountability.
            </p>
            <div className="flex flex-col gap-1.5">
              {['Automated assignment', 'Escalation paths', 'Status monitoring'].map((b) => (
                <div key={b} className="flex items-center gap-2 text-xs text-white/45">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent/60 flex-shrink-0" />
                  {b}
                </div>
              ))}
            </div>
          </div>

          {/* Row 3 */}
          {/* col-1–2: RealTimeAlerts (wide) */}
          <div className="feature-bento-card opacity-100 hover-lift card-glow cursor-pointer md:col-span-2 p-7 flex flex-col gap-5 min-h-[240px] rounded-xl overflow-hidden relative"
            style={{ background: 'linear-gradient(135deg, rgba(26,58,92,0.9) 0%, rgba(15,32,64,0.95) 100%)', border: '1px solid rgba(200,150,90,0.2)' }}>
            <div className="absolute top-0 right-0 w-48 h-48 blob-primary opacity-40" />
            <div className="flex items-start gap-4 relative z-10">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(200,150,90,0.2)', border: '1px solid rgba(200,150,90,0.3)' }}>
                <Icon name="BellAlertIcon" size={24} className="text-accent" />
              </div>
              <div>
                <span className="text-sm font-bold uppercase tracking-widest text-accent">Intelligence</span>
                <h3 className="text-xl font-bold text-white mt-0.5">Real-Time Alerts</h3>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed relative z-10 flex-1">
              Live notifications for compliance alerts, document expiry, high-risk site warnings, and task reminders — delivered before issues escalate.
            </p>
            <div className="grid grid-cols-2 gap-2 relative z-10">
              {['Compliance alerts', 'Document expiry warnings', 'High-risk site alerts', 'Task reminders'].map((b) => (
                <div key={b} className="flex items-center gap-2 text-xs text-white/50">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                  {b}
                </div>
              ))}
            </div>
          </div>

          {/* col-3: ExecutiveReporting */}
          <div className="feature-bento-card opacity-100 hover-lift card-glow cursor-pointer dark-card p-7 flex flex-col gap-4 min-h-[240px]">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(26,58,92,0.6)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <Icon name="ChartBarIcon" size={24} className="text-white" />
            </div>
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-accent">Reporting</span>
              <h3 className="text-xl font-bold text-white mt-0.5">Executive Reporting</h3>
            </div>
            <p className="text-white/55 text-sm leading-relaxed flex-1">
              Cross-site comparisons, compliance trends, and real-time dashboards for leadership decision-making.
            </p>
            <div className="flex flex-col gap-1.5">
              {['Cross-site comparisons', 'Compliance trends', 'Real-time dashboards'].map((b) => (
                <div key={b} className="flex items-center gap-2 text-xs text-white/45">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent/60 flex-shrink-0" />
                  {b}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}