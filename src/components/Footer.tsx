import React from 'react';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-secondary py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Logo + Brand */}
        <div className="flex items-center gap-3">
          <AppLogo size={32} />
          <span className="font-display font-bold text-base text-white tracking-tight">
            Nexora<span className="text-accent">One</span>
          </span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-6 text-sm font-medium text-white/50">
          <a href="#features" className="hover:text-white transition-colors min-h-[44px] flex items-center">Platform</a>
          <a href="#roi" className="hover:text-white transition-colors min-h-[44px] flex items-center">Benefits</a>
          <a href="#why" className="hover:text-white transition-colors min-h-[44px] flex items-center">Why Us</a>
          <a href="#contact" className="hover:text-white transition-colors min-h-[44px] flex items-center">Contact</a>
        </div>

        {/* Social + Copyright */}
        <div className="flex items-center gap-4">
          <a href="#" aria-label="LinkedIn" className="p-2 text-white/40 hover:text-accent transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center">
            <Icon name="GlobeAltIcon" size={18} />
          </a>
          <span className="text-white/30 text-sm">
            © 2026 NexoraOne. Privacy · Terms
          </span>
        </div>
      </div>
    </footer>
  );
}