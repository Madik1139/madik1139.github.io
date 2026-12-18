import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowDown, Check, Copy, Github, Globe, Linkedin, Mail } from 'lucide-react';
import type { ChapterMeta, ContactData, ContactLink, UIStrings } from '../../data/cvData';
import { getPrefersReducedMotion } from '../../hooks/useReducedMotion';
import { scrollToTarget } from '../../state/scrollStore';
import { CadRegistrationMarks } from '../hud/CadRegistrationMarks';
import { ChapterHeader } from './ChapterHeader';

interface ContactSectionProps {
  readonly chapter: ChapterMeta;
  readonly contact: ContactData;
  readonly ui: UIStrings['contact'];
}

const COPY_FEEDBACK_MS = 2200;

async function copyTextToClipboard(value: string): Promise<boolean> {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Fall through to textarea copy fallback
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function ContactPlatformIcon({ platform }: { readonly platform: ContactLink['platform'] }) {
  switch (platform) {
    case 'github':
      return <Github className="h-4 w-4 text-accent-primary" strokeWidth={1.5} aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className="h-4 w-4 text-accent-primary" strokeWidth={1.5} aria-hidden="true" />;
    case 'email':
      return <Mail className="h-4 w-4 text-accent-primary" strokeWidth={1.5} aria-hidden="true" />;
    default:
      return <Globe className="h-4 w-4 text-accent-primary" strokeWidth={1.5} aria-hidden="true" />;
  }
}

export function ContactSection({ chapter, contact, ui }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(contact.email);
    if (!ok) return;

    setCopied(true);
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      resetTimerRef.current = null;
    }, COPY_FEEDBACK_MS);
  };

  const handleJumpToSandbox = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    scrollToTarget('#sandbox', { immediate: getPrefersReducedMotion() });
  };

  const linksGridClass =
    contact.links.length === 1
      ? 'sm:grid-cols-1'
      : contact.links.length === 2
        ? 'sm:grid-cols-2'
        : 'sm:grid-cols-3';

  return (
    <section
      id={chapter.id}
      aria-labelledby="contact-heading"
      className="relative py-24 pb-20 sm:py-32"
    >
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-10">
        <div className="mx-auto w-fit rounded-lg border border-blueprint-border/50 bg-canvas/80 px-5 py-3 backdrop-blur-sm">
          <ChapterHeader chapter={chapter} align="center" headingId="contact-heading" />
        </div>

        <div className="blueprint-card relative mt-10 rounded-lg p-6 sm:p-10 lg:mt-20">
          <CadRegistrationMarks offset="normal" />

          <div className="mx-auto max-w-2xl text-center">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <div className="inline-flex items-center gap-2 rounded border border-blueprint-border bg-surface px-3 py-1 font-mono text-[11px] tracking-[0.14em] text-ink-primary">
                <span className="h-2 w-2 rounded-full bg-status-live" aria-hidden="true" />
                <span>{ui.statusBadge}</span>
              </div>
              <span className="rounded border border-blueprint-border/60 bg-canvas/70 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-ink-secondary">
                {ui.sheetTag}
              </span>
            </div>

            <h3 className="mt-5 text-2xl font-bold leading-tight text-ink-primary sm:text-3xl">
              {contact.headline}
            </h3>

            <p className="mt-3 text-[0.95rem] leading-[1.65] text-ink-secondary sm:text-base">
              {contact.description}
            </p>

            {/* Primary Email Bar with One-Click Copy */}
            <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <div className="flex min-h-[44px] max-w-full items-center justify-center break-all rounded border border-blueprint-border bg-surface px-4 font-mono text-xs text-ink-primary sm:h-10 sm:min-h-0 sm:text-sm">
                {contact.email}
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={`no-print inline-flex h-11 items-center justify-center gap-2 rounded border px-4 font-mono text-xs font-semibold tracking-[0.1em] transition-colors duration-200 ease-mechanical focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary sm:h-10 ${
                  copied
                    ? 'border-status-live bg-status-live/15 text-status-live'
                    : 'border-blueprint-border bg-surface text-ink-primary hover:border-blueprint-active hover:text-accent-primary'
                }`}
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                )}
                <span>
                  {copied
                    ? contact.copiedFeedbackLabel
                    : contact.copyButtonLabel.toUpperCase()}
                </span>
              </button>

              <a
                href={`mailto:${contact.email}`}
                className="no-print inline-flex h-11 items-center justify-center gap-2 rounded border border-accent-primary bg-accent-primary px-4 font-mono text-xs font-semibold tracking-[0.1em] text-canvas transition-colors duration-200 ease-mechanical hover:bg-accent-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary sm:h-10"
              >
                <Mail className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>{ui.sendEmailLabel}</span>
              </a>
            </div>

            <span className="sr-only" role="status" aria-live="polite">
              {copied ? `${contact.email} ${ui.copiedAriaSuffix}` : ''}
            </span>
          </div>

          {/* Contact Links */}
          <ul className={`mt-8 grid grid-cols-1 gap-3 border-t border-blueprint-border pt-6 ${linksGridClass}`}>
            {contact.links.map((link) => (
              <li key={link.id}>
                <a
                  href={link.url}
                  target={link.platform === 'email' ? undefined : '_blank'}
                  rel={link.platform === 'email' ? undefined : 'noreferrer'}
                  className="flex flex-col gap-1 rounded border border-blueprint-border bg-surface/75 p-4 transition-colors duration-200 ease-mechanical hover:border-blueprint-active hover:bg-surface-elevated"
                >
                  <div className="flex items-center gap-2">
                    <ContactPlatformIcon platform={link.platform} />
                    <span className="font-mono text-xs font-medium tracking-[0.1em] text-ink-primary">
                      {link.label.toUpperCase()}
                    </span>
                  </div>
                  <span className="truncate font-mono text-xs text-ink-secondary">
                    {link.handle}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          {/* Transition Cue to Chapter 06 Interactive 3D Lab */}
          <div className="no-print mt-8 flex flex-col items-center justify-between gap-3 border-t border-blueprint-border pt-5 sm:flex-row">
            <p className="font-mono text-[11px] tracking-[0.12em] text-ink-secondary">
              {ui.nextLabCue}
            </p>
            <a
              href="#sandbox"
              onClick={handleJumpToSandbox}
              className="inline-flex h-11 items-center gap-2 rounded border border-blueprint-border bg-surface px-4 font-mono text-xs tracking-[0.1em] text-ink-primary transition-colors duration-200 ease-mechanical hover:border-blueprint-active hover:text-accent-primary sm:h-10"
            >
              <span>{ui.inspectLabLabel}</span>
              <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
