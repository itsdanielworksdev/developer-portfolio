import { Code2, Database, Rocket, Wrench, type LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

type SkillGroup = {
  title: string
  icon: LucideIcon
  skills: string[]
}

const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    icon: Code2,
    skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS'],
  },
  {
    title: 'Backend and Database',
    icon: Database,
    skills: ['Supabase', 'PostgreSQL', 'Authentication', 'Database Integration'],
  },
  {
    title: 'Tools',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'Vercel', 'V0', 'ChatGPT'],
  },
  {
    title: 'Development',
    icon: Rocket,
    skills: [
      'Responsive Web Design',
      'Full-Stack Development',
      'SaaS Development',
      'E-commerce Development',
      'AI-Assisted Development',
      'AI Application Development',
    ],
  },
]

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-border bg-muted/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="skills-heading"
            eyebrow="Skills"
            title="Technologies and tools I work with"
            description="The languages, frameworks and tools I use to design, build and ship web applications."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {skillGroups.map(({ title, icon: Icon, skills }, index) => (
            <Reveal key={title} delay={index * 80}>
              <article className="group h-full rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brand/40 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl border border-border text-brand transition-colors group-hover:bg-brand/10">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${title} skills`}>
                  {skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-border bg-background px-3 py-1.5 text-sm text-foreground/90"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
