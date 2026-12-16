import { ArrowUpRight, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/lib/site-config";
import { personas, defaultPersona } from "@/content/personas";
import { portfolioHero } from "@/content/portfolio";
import { LeadOrbit } from "@/components/LeadOrbit";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="relative mx-auto max-w-[1200px] px-6 pt-12 lg:pt-10">
        <div className="mx-auto flex max-w-[940px] flex-col items-center text-center">
          <p className="mono-tag text-accent">{portfolioHero.eyebrow}</p>
          <h1 className="balance mt-4 text-4xl font-medium leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {portfolioHero.headline}
          </h1>
          <p className="mt-5 max-w-[62ch] lg:max-w-[820px] text-base text-pretty text-ink-secondary lg:text-lg">
            {portfolioHero.body}
          </p>
          <div className="mt-7 lg:mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 rounded-button bg-ink px-5 py-3 text-sm font-medium text-canvas transition-colors hover:bg-accent"
            >
              <EnvelopeSimple size={16} weight="bold" aria-hidden />
              Email me
            </a>
            <a
              href={siteConfig.linkedinUrl}
              className="inline-flex items-center gap-1.5 px-1 py-3 text-sm font-medium text-ink underline decoration-border-strong decoration-1 underline-offset-4 transition-colors hover:decoration-accent"
            >
              LinkedIn
              <ArrowUpRight size={14} weight="bold" aria-hidden />
            </a>
            <a
              href="#experience"
              className="inline-flex items-center px-1 py-3 text-sm font-medium text-ink underline decoration-border-strong decoration-1 underline-offset-4 transition-colors hover:decoration-accent"
            >
              See my experience
            </a>
          </div>
        </div>
        <LeadOrbit orbit={personas[defaultPersona].orbit} />
      </div>
    </section>
  );
}
