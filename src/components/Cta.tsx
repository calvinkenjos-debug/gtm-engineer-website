import { ArrowUpRight, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/lib/site-config";
import { contactCopy } from "@/content/portfolio";
import { Reveal } from "@/components/Reveal";

// Closing contact block on every page. The portfolio has no booking links.
export function Cta() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-border bg-ink py-20 text-dark-text md:py-28">
      <div className="relative mx-auto max-w-[720px] px-6 text-center">
        <Reveal>
          <h2 className="balance text-3xl font-medium tracking-tight md:text-4xl">{contactCopy.heading}</h2>
          <p className="balance mx-auto mt-4 max-w-[48ch] text-base text-dark-text-secondary">{contactCopy.body}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 rounded-button bg-accent px-6 py-3 text-sm font-medium text-accent-on transition-colors hover:bg-accent-hover"
            >
              <EnvelopeSimple size={16} weight="bold" aria-hidden />
              Email me
            </a>
            <a
              href={siteConfig.linkedinUrl}
              className="inline-flex items-center gap-1.5 py-3 text-sm font-medium text-dark-text underline decoration-dark-text-secondary underline-offset-4"
            >
              LinkedIn
              <ArrowUpRight size={14} weight="bold" aria-hidden />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
