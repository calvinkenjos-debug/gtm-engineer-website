import { Check, WebhooksLogo } from "@phosphor-icons/react/dist/ssr";
import { certifications, earlierRoles, education, experience, toolsUsed, type Role } from "@/content/portfolio";
import { Reveal } from "@/components/Reveal";
import { ToolLogo } from "@/components/ToolLogo";

// Official marks sit on a white tile so app-icon squares (Finzly) and
// transparent crests (Easwari, SSN) read as one set on the paper canvas.
// The name always sits next to the tile as text, so the image is decorative.
function BrandTile({ src, size = 40 }: { src: string; size?: number }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-border bg-white p-1"
      style={{ width: size, height: size }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="size-full rounded-[6px] object-contain" loading="lazy" decoding="async" />
    </span>
  );
}

function RoleBlock({ role }: { role: Role }) {
  return (
    <article className="grid gap-6 border-t border-border py-10 md:grid-cols-[1fr_1.6fr] md:gap-16">
      <div>
        <div className="flex items-center gap-3">
          {role.logo && <BrandTile src={role.logo} />}
          <h3 className="text-2xl font-medium tracking-tight text-ink">{role.company}</h3>
        </div>
        <p className="mt-1 text-base font-medium text-ink">{role.title}</p>
        <p className="mt-1 text-sm text-ink-secondary">
          {role.dates} · {role.location}
        </p>
        <p className="mt-4 max-w-[36ch] text-base leading-relaxed text-ink-secondary">{role.summary}</p>
      </div>
      <ul className="grid gap-3">
        {role.highlights.map((h) => (
          <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-ink-secondary">
            <Check size={16} weight="bold" aria-hidden className="mt-1 shrink-0 text-accent" />
            {h}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-16 border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <Reveal>
          <h2 className="balance max-w-[22ch] text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
            Where I&apos;ve done the work.
          </h2>
        </Reveal>

        <div className="mt-12">
          {experience.map((role) => (
            <RoleBlock key={role.company} role={role} />
          ))}
        </div>

        <h3 className="mt-8 border-t border-border pt-10 text-base font-medium text-ink">Earlier</h3>
        <div className="mt-2">
          {earlierRoles.map((role) => (
            <RoleBlock key={role.company} role={role} />
          ))}
        </div>

        <div className="grid gap-10 border-t border-border pt-10 md:grid-cols-3 md:gap-16">
          <div>
            <h3 className="text-base font-medium text-ink">Tools I work in</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
              {toolsUsed.map((t) => (
                <li key={t.name} className="flex items-center gap-2.5 text-sm text-ink-secondary">
                  {t.slug ? (
                    <ToolLogo name={t.name} slug={t.slug} size={20} className="shrink-0" />
                  ) : (
                    <WebhooksLogo size={20} aria-hidden className="shrink-0 text-ink-faint" />
                  )}
                  {t.name}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-base font-medium text-ink">Education</h3>
            <ul className="mt-4 grid gap-4">
              {education.map((e) => (
                <li key={e.degree} className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary">
                  <BrandTile src={e.logo} />
                  <span>
                    <span className="font-medium text-ink">{e.degree}</span>
                    <br />
                    {e.school}, {e.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-base font-medium text-ink">Certification</h3>
            <ul className="mt-4 grid gap-4">
              {certifications.map((c) => (
                <li key={c.name} className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary">
                  <BrandTile src={c.logo} />
                  <span>
                    <span className="font-medium text-ink">{c.name}</span>
                    <br />
                    {c.issuer}, {c.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
