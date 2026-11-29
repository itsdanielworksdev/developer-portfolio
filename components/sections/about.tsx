import { Database, KeyRound, LayoutTemplate, MonitorSmartphone, Server } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const focusAreas = [
  { icon: LayoutTemplate, label: 'Frontend development' },
  { icon: Server, label: 'Backend integration' },
  { icon: KeyRound, label: 'Authentication' },
  { icon: Database, label: 'Database management' },
  { icon: MonitorSmartphone, label: 'Responsive user interfaces' },
]

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-border py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <Reveal>
          <SectionHeading id="about-heading" eyebrow="About" title="About Me" />
          <div className="mt-8 space-y-5 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            <p>
              I am a Full-Stack Developer interested in building modern web applications that solve
              practical problems. My development experience includes frontend development, backend
              integration, authentication, database management and responsive user interfaces.
            </p>
            <p>
              I work with technologies such as{' '}
              <span className="text-foreground">
                Next.js, React, TypeScript, JavaScript, Tailwind CSS, Supabase and PostgreSQL
              </span>
              .
            </p>
            <p>
              I enjoy learning new technologies, improving my development skills and building useful
              products with AI-assisted development tools.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:pt-14">
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <h3 className="font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
              What my work covers
            </h3>
            <ul className="mt-6 divide-y divide-border">
              {focusAreas.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-medium">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
