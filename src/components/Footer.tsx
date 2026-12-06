import { SITE_CONFIG } from '@/data/site';

export function Footer() {
  return (
    <footer className="border-t border-outline bg-surface-card py-gutter-lg">
      <div className="max-w-6xl mx-auto px-4 sm:px-page-margin text-center">
        <p className="font-label text-label-md text-on-surface-muted">
          {SITE_CONFIG.footerText}
        </p>
      </div>
    </footer>
  );
}
