'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

const navLinks = [
  { label: 'Platform', href: '#features' },
  { label: 'Benefits', href: '#roi' },
  { label: 'Why NexoraOne', href: '#why' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      const handleScroll = () => setMenuOpen(false);
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'py-3 bg-secondary/90 backdrop-blur-xl border-b border-white/8' :'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <AppLogo size={36} />
          <span className="font-display font-bold text-xl text-white tracking-tight hidden sm:block">
            Nexora<span className="text-accent">One</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks?.map((link) => (
            <a
              key={link?.label}
              href={link?.href}
              className="text-sm font-medium text-white/70 hover:text-white transition-colors duration-200"
            >
              {link?.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#contact"
            className="btn-outline text-sm py-2.5 px-5"
          >
            Book a Demo
          </a>
          <a
            href="#contact"
            className="btn-primary text-sm py-2.5 px-5"
          >
            Get Started
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 text-white/80 hover:text-white transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <Icon name="XMarkIcon" size={24} />
          ) : (
            <Icon name="Bars3Icon" size={24} />
          )}
        </button>
      </div>
      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-secondary/95 backdrop-blur-xl border-t border-white/10">
          <div className="flex flex-col px-6 py-6 gap-5">
            {navLinks?.map((link) => (
              <a
                key={link?.label}
                href={link?.href}
                className="text-white/80 hover:text-accent text-lg font-medium transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link?.label}
              </a>
            ))}
            <a
              href="#contact"
              className="btn-primary justify-center mt-2"
              onClick={() => setMenuOpen(false)}
            >
              Book a Demo
            </a>
          </div>
        </div>
      )}
    </header>
  );
}