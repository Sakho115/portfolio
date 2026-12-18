import React, { useState } from 'react';
import { Home, User, Briefcase, Code, Mail, Menu, X } from 'lucide-react';
import { useWorld } from '../world/WorldContext';
import { WorldToggle } from '../world/WorldToggle';
import { cn } from '../ui/Button';

export interface NavItem {
  id: string;
  label: string;
  part: 'part1' | 'part2' | 'part3' | 'part4';
  icon: React.ComponentType<{ size?: number | string; className?: string }>;
}

export const navItems: NavItem[] = [
  { id: 'entrance', label: 'Home', part: 'part1', icon: Home },
  { id: 'human-world', label: 'About', part: 'part2', icon: User },
  { id: 'skeleton-world', label: 'Projects', part: 'part3', icon: Briefcase },
  { id: 'skills', label: 'Skills', part: 'part3', icon: Code },
  { id: 'connection', label: 'Contact', part: 'part4', icon: Mail },
];

export interface NavigationProps {
  activeSection?: string;
  onNavigate?: (id: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeSection = 'entrance',
  onNavigate,
}) => {
  const { isSkeleton } = useWorld();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    if (onNavigate) {
      onNavigate(id);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-colors duration-world ease-cinematic backdrop-blur-md border-b',
        isSkeleton
          ? 'bg-skeleton-void/85 border-skeleton-blood/50 text-skeleton-ash'
          : 'bg-human-bone-white/85 border-human-sand/40 text-human-ink'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo & Spine */}
        <div
          onClick={() => handleNavClick('entrance')}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <span className="text-brand-crimson font-serif text-lg group-hover:rotate-45 transition-transform duration-300">
            ✦
          </span>
          <span className="font-logo text-2xl tracking-tight group-hover:text-brand-crimson transition-colors">
            SAKHO115
          </span>
        </div>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={cn(
                  'relative py-1 tracking-wide transition-colors duration-200 hover:text-brand-crimson focus:outline-none',
                  isActive
                    ? 'text-brand-crimson font-semibold'
                    : isSkeleton
                    ? 'text-skeleton-bone hover:text-skeleton-ash'
                    : 'text-human-taupe hover:text-human-ink'
                )}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-crimson rounded-full animate-fade-in" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Controls: Mode Toggle + Mobile Burger */}
        <div className="flex items-center gap-4">
          <WorldToggle />

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-lg text-current hover:bg-current/10 focus:outline-none"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className={cn(
            'md:hidden px-4 pt-2 pb-6 border-b space-y-2 backdrop-blur-lg',
            isSkeleton
              ? 'bg-skeleton-night/95 border-skeleton-blood text-skeleton-ash'
              : 'bg-human-bone-white/95 border-human-sand text-human-ink'
          )}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-sm transition-colors',
                  isActive
                    ? 'bg-brand-crimson/10 text-brand-crimson font-medium'
                    : 'hover:bg-current/5'
                )}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
