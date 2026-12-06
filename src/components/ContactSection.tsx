import { useState } from 'react';
import { CONTACT_CONTENT } from '@/data/contact';
import { EnvelopeAccent, MaterialIcon } from '@/components/ui/Icons';
import { RichText } from '@/components/ui/RichText';

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const handleCopyEmail = async (address: string) => {
    try {
      await navigator.clipboard.writeText(address);
    } catch {
      // Clipboard API may be unavailable in insecure contexts
    }
    setCopiedEmail(address);
    window.setTimeout(() => {
      setCopiedEmail((current) => (current === address ? null : current));
    }, 2000);
  };

  return (
    <section
      id="contact"
      className="stationery-pinstripe border-t border-outline py-12 sm:py-16 lg:py-section-lg"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-page-margin">
        <div className="bg-surface-card border border-outline rounded-lg p-6 sm:p-8 md:p-12 shadow-sm flex flex-col gap-6 sm:gap-gutter-lg">
          {/* Header & Location */}
          <div className="flex flex-col items-center text-center gap-4">
            <EnvelopeAccent />

            <div className="flex flex-col items-center gap-gutter-sm">
              <h2 className="font-headline text-headline-sm sm:text-headline-md md:text-headline-lg-mobile text-on-surface max-w-2xl text-balance">
                {CONTACT_CONTENT.headline}
              </h2>
              <p className="font-body text-body-sm sm:text-body-md text-on-surface-variant max-w-prose text-pretty">
                <RichText segments={CONTACT_CONTENT.description} />
              </p>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-callout border border-outline text-on-surface-variant">
              <MaterialIcon
                name="location_on"
                className="text-body-md text-primary shrink-0"
              />
              <span className="font-label text-label-md">
                {CONTACT_CONTENT.location}
              </span>
            </div>
          </div>

          {/* Direct Emails */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md pt-6 border-t border-outline">
            {CONTACT_CONTENT.emails.map((item) => {
              const isCopied = copiedEmail === item.address;
              return (
                <div
                  key={item.address}
                  className="flex flex-col gap-1.5 bg-surface-callout border border-outline rounded-md p-4"
                >
                  <span className="font-label text-label-sm uppercase text-on-surface-muted">
                    {item.label}
                  </span>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
                    <a
                      href={`mailto:${item.address}`}
                      className="font-label text-label-md text-on-surface hover:text-primary hover:underline break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                    >
                      {item.address}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyEmail(item.address)}
                      aria-label={`Copy ${item.label}`}
                      className="shrink-0 min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded bg-surface-accent text-on-surface-accent border border-outline font-label text-label-sm hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
                    >
                      <MaterialIcon
                        name={isCopied ? 'check' : 'content_copy'}
                        className="text-body-sm text-primary"
                      />
                      <span>{isCopied ? 'Copied!' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Profile & Resource Links */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm pt-6 border-t border-outline">
            {CONTACT_CONTENT.profileLinks.map((link) => {
              const isExternal =
                link.external ||
                link.href.startsWith('http://') ||
                link.href.startsWith('https://');

              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="min-h-[44px] inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded border border-outline bg-surface-callout hover:border-primary hover:bg-surface-accent font-label text-label-md text-on-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>{link.label}</span>
                  <MaterialIcon
                    name={link.icon}
                    className="text-body-md text-primary shrink-0"
                  />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
