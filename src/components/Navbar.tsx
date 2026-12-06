import { useState } from 'react';
import { SITE_CONFIG } from '@/data/site';
import { MaterialIcon } from '@/components/ui/Icons';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-surface-card/95 backdrop-blur-sm border-b border-outline">
      <div className="max-w-6xl mx-auto px-4 sm:px-page-margin h-16 flex items-center justify-between gap-gutter-md">
        <a
          href="#"
          onClick={() => setMenuOpen(false)}
          className="font-headline text-headline-sm text-on-surface whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm px-1"
        >
          {SITE_CONFIG.brandName}
        </a>

        {/* Tablet & Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden sm:flex items-center gap-gutter-lg md:gap-gutter-xl"
        >
          {SITE_CONFIG.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-label text-label-lg text-on-surface-variant hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm px-1.5 py-2 transition-colors duration-state-change ease-state-change"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="sm:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-outline bg-surface-card text-on-surface hover:bg-surface-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
        >
          <MaterialIcon name={menuOpen ? 'close' : 'menu'} className="text-headline-md" />
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="sm:hidden border-t border-outline bg-surface-card px-4 py-3 flex flex-col gap-1 shadow-sm"
        >
          {SITE_CONFIG.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="w-full px-3 py-3 rounded font-label text-label-lg text-on-surface-variant hover:text-primary hover:bg-surface-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
