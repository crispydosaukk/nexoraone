'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const heroStats = [
  { value: '10K+', label: 'Sites Managed' },
  { value: '70%', label: 'Fewer Missed Deadlines' },
  { value: '90%', label: 'Document Visibility' },
];

export default function HeroSection() {
  const headlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spans = headlineRef?.current?.querySelectorAll<HTMLElement>('.line-reveal > span');
    if (!spans) return;
    spans?.forEach((span, i) => {
      span.style.transitionDelay = `${i * 120}ms`;
      span.style.transition = 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)';
      requestAnimationFrame(() => {
        span.style.transform = 'translateY(0)';
      });
    });
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-end justify-start overflow-hidden gradient-hero-bg"
    >
      {/* Noise overlay */}
      <div className="noise-overlay" />
      {/* Atmospheric blobs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 blob-primary animate-float" />
      <div className="absolute bottom-1/3 left-1/3 w-[32rem] h-[32rem] blob-secondary" />
      <div className="absolute top-1/2 right-1/8 w-64 h-64 blob-primary" style={{ animationDelay: '2s' }} />
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(200,150,90,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(200,150,90,0.3) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 pt-40 w-full">
        {/* Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/6 border border-accent/30 backdrop-blur-sm mb-10">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse-ring" />
          <span className="text-xs font-bold uppercase tracking-widest text-accent">
            Enterprise Compliance & Operations Intelligence
          </span>
        </div>

        {/* Headline */}
        <div ref={headlineRef} className="mb-8">
          <h1 className="text-hero-xl font-black text-white">
            <span className="line-reveal block">
              <span>One Platform.</span>
            </span>
            <span className="line-reveal block">
              <span>Complete Compliance.</span>
            </span>
            <span className="line-reveal block mt-1">
              <span className="gradient-accent-text">Total Visibility.</span>
            </span>
          </h1>
        </div>

        {/* Subhead */}
        <p className="text-lg md:text-xl text-white/60 max-w-2xl leading-relaxed mb-12 font-medium">
          Centralize multi-site operations, automate compliance tracking, and get real-time intelligence across your entire organization — from 10 sites to 10,000.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 mb-20">
          <a href="#contact" className="btn-primary text-base py-4 px-8">
            <Icon name="CalendarDaysIcon" size={18} />
            Book an Executive Demo
          </a>
          <a href="#features" className="btn-outline text-base py-4 px-8">
            <Icon name="PlayCircleIcon" size={18} />
            Explore the Platform
          </a>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-6 max-w-xl border-t border-white/10 pt-10">
          {heroStats?.map((stat) => (
            <div key={stat?.label} className="flex flex-col gap-1">
              <span className="text-2xl md:text-3xl font-black text-white">{stat?.value}</span>
              <span className="text-xs font-semibold uppercase tracking-wider text-white/40">{stat?.label}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:flex flex-col items-center gap-1 opacity-40">
        <Icon name="ChevronDownIcon" size={28} className="text-white" />
      </div>
    </section>
  );
}