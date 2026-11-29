import { Download, FileText, Mail } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { resume, site } from '@/lib/site'
import { projects } from '@/src/data/projects'
import { cn } from '@/lib/utils'

const coreStack = ['Next.js', 'React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL']

export function Resume() {
  const highlights = [
    { label: 'Role', value: site.title },
    { label: 'Focus', value: 'Responsive web applications, SaaS and e-commerce' },
    { label: 'Featured work', value: projects.map((project) => project.title).join(', ') },
  ]

  return (
    <section id="resume" aria-labelledby="resume-heading" className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            id="resume-heading"
            eyebrow="Resume"
            title="Resume / CV"
            description="A summary of my focus and core technologies. A full, downloadable CV will be added here."
          />
          <dl className="mt-10 divide-y divide-border border-y border-border">
            {highlights.map((item) => (
              <div key={item.label} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-4">
                <dt className="font-mono text-xs tracking-widest text-muted-foreground uppercase sm:pt-0.5">
                  {item.label}
                </dt>
                <dd className="text-sm sm:text-base">{item.value}</dd>
              </div>
            ))}
            <div className="grid gap-2 py-4 sm:grid-cols-[8rem_1fr] sm:gap-4">
              <dt className="font-mono text-xs tracking-widest text-muted-foreground uppercase sm:pt-1">
                Core stack
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {coreStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md bg-secondary px-2.5 py-1 font-mono text-xs text-secondary-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={120}>
          {resume.fileUrl ? (
            <div className="flex h-full flex-col items-start justify-center rounded-3xl border border-border bg-card p-8 sm:p-10">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                <FileText className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-xl font-semibold tracking-tight">Download my CV</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                The full version of my CV, available as a PDF.
              </p>
              <a
                href={resume.fileUrl}
                download
                className={cn(buttonVariants({ size: 'lg' }), 'mt-8 h-12 rounded-full px-7 text-base')}
              >
                <Download className="size-4" aria-hidden="true" />
                Download CV (PDF)
              </a>
            </div>
          ) : (
            <div className="flex h-full flex-col items-start justify-center rounded-3xl border border-dashed border-border bg-muted/40 p-8 sm:p-10">
              <span className="flex size-12 items-center justify-center rounded-2xl border border-border bg-card text-muted-foreground">
                <FileText className="size-6" aria-hidden="true" />
              </span>
              <p className="mt-6 font-mono text-xs tracking-widest text-muted-foreground uppercase">
                Coming soon
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">My CV is being prepared</h3>
              <p className="mt-2 max-w-md leading-relaxed text-pretty text-muted-foreground">
                A downloadable CV will be available here soon. In the meantime, you can request it
                through the contact form.
              </p>
              <a
                href="#contact"
                className={cn(
                  buttonVariants({ size: 'lg', variant: 'outline' }),
                  'mt-8 h-12 rounded-full px-7 text-base',
                )}
              >
                <Mail className="size-4" aria-hidden="true" />
                Request my CV
              </a>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
