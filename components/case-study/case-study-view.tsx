import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, CircleDashed, Info, Sparkles } from 'lucide-react'
import type { CaseStudy, Project } from '@/src/data/projects'
import { buttonVariants } from '@/components/ui/button'
import { ExternalLink } from '@/components/external-link'
import { GitHubIcon } from '@/components/icons'
import { Reveal } from '@/components/reveal'
import { CaseStudyGallery } from '@/components/case-study/case-study-gallery'
import { cn } from '@/lib/utils'

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'features', label: 'Features' },
  { id: 'technologies', label: 'Technologies' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'contributions', label: 'Contributions' },
  { id: 'validation', label: 'Testing' },
  { id: 'limitations', label: 'Limitations' },
  { id: 'screenshots', label: 'Screenshots' },
] as const

type CaseStudyViewProps = {
  project: Project
  caseStudy: CaseStudy
  nextProject?: Project
}

export function CaseStudyView({ project, caseStudy, nextProject }: CaseStudyViewProps) {
  return (
    <article aria-labelledby="case-study-title">
      <header className="relative overflow-hidden border-b border-border pt-28 pb-14 sm:pt-36 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)] opacity-60"
        />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <Link
            href="/#case-studies"
            className="inline-flex items-center gap-1.5 rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            All case studies
          </Link>
          <p className="mt-8 font-mono text-xs font-medium tracking-widest text-brand uppercase">
            Case Study · {project.category}
          </p>
          <h1
            id="case-study-title"
            className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
            {caseStudy.summary}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ExternalLink
              href={project.liveUrl}
              className={cn(buttonVariants({ size: 'lg' }), 'h-12 rounded-full px-7 text-base')}
            >
              Live Demo
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only">for {project.title} (opens in a new tab)</span>
            </ExternalLink>
            <ExternalLink
              href={project.githubUrl}
              className={cn(
                buttonVariants({ size: 'lg', variant: 'outline' }),
                'h-12 rounded-full px-7 text-base',
              )}
            >
              <GitHubIcon className="size-4" />
              GitHub Repository
              <span className="sr-only">for {project.title} (opens in a new tab)</span>
            </ExternalLink>
          </div>

          {project.note ? (
            <p className="mt-6 flex max-w-2xl items-start gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
              <Info className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
              {project.note}
            </p>
          ) : null}
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[13rem_1fr] lg:gap-16">
        <nav aria-label="Case study sections" className="hidden lg:block">
          <ul className="sticky top-28 space-y-1 border-l border-border">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 space-y-16 sm:space-y-20">
          <CaseStudySection id="overview" number="01" title="Overview and the problem it solves">
            <p className="leading-relaxed text-pretty text-muted-foreground sm:text-lg">{caseStudy.overview}</p>
            <div className="mt-6 rounded-2xl border border-border bg-muted/40 p-6">
              <h3 className="font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
                The problem
              </h3>
              <p className="mt-3 leading-relaxed text-pretty">{caseStudy.problem}</p>
            </div>
          </CaseStudySection>

          <CaseStudySection id="features" number="02" title="Main features and functionality">
            <CheckList items={caseStudy.functionality} columns />
          </CaseStudySection>

          <CaseStudySection id="technologies" number="03" title="Technologies used">
            <ul className="flex flex-wrap gap-2" aria-label="Technologies">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-lg border border-border bg-card px-3.5 py-2 font-mono text-sm"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </CaseStudySection>

          <CaseStudySection id="architecture" number="04" title="Architecture and technical decisions">
            <ol className="grid gap-4 sm:grid-cols-2">
              {caseStudy.architecture.map((decision) => (
                <li key={decision.title} className="rounded-2xl border border-border bg-card p-6">
                  <h3 className="font-semibold tracking-tight">{decision.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{decision.detail}</p>
                </li>
              ))}
            </ol>
          </CaseStudySection>

          <CaseStudySection id="contributions" number="05" title="My development contributions">
            <CheckList items={caseStudy.contributions} icon="sparkles" />
          </CaseStudySection>

          <CaseStudySection id="validation" number="06" title="Testing and validation">
            <CheckList items={caseStudy.validation} />
            <p className="mt-5 flex items-start gap-2 text-sm text-muted-foreground">
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              Testing so far has been manual. Automated tests are listed under future improvements.
            </p>
          </CaseStudySection>

          <CaseStudySection id="limitations" number="07" title="Current limitations and future improvements">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-semibold tracking-tight">Current limitations</h3>
                <ul className="mt-4 space-y-3">
                  {caseStudy.limitations.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed">
                      <CircleDashed className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-semibold tracking-tight">Planned improvements</h3>
                <ul className="mt-4 space-y-3">
                  {caseStudy.futureImprovements.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed">
                      <ArrowRight className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CaseStudySection>

          <CaseStudySection id="screenshots" number="08" title="Screenshots">
            <CaseStudyGallery screenshots={caseStudy.screenshots} />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ExternalLink
                href={project.liveUrl}
                className={cn(buttonVariants({ size: 'lg' }), 'h-11 rounded-full px-6')}
              >
                Live Demo
                <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only">for {project.title} (opens in a new tab)</span>
              </ExternalLink>
              <ExternalLink
                href={project.githubUrl}
                className={cn(buttonVariants({ size: 'lg', variant: 'outline' }), 'h-11 rounded-full px-6')}
              >
                <GitHubIcon className="size-4" />
                GitHub Repository
                <span className="sr-only">for {project.title} (opens in a new tab)</span>
              </ExternalLink>
            </div>
          </CaseStudySection>

          {nextProject ? (
            <Link
              href={`/case-studies/${nextProject.id}`}
              className="group flex items-center justify-between gap-6 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brand/40 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none sm:p-8"
            >
              <span>
                <span className="block font-mono text-xs tracking-widest text-muted-foreground uppercase">
                  Next case study
                </span>
                <span className="mt-2 block text-xl font-semibold tracking-tight sm:text-2xl">
                  {nextProject.title}
                </span>
              </span>
              <ArrowRight
                className="size-5 shrink-0 text-brand transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  )
}

function CaseStudySection({
  id,
  number,
  title,
  children,
}: {
  id: string
  number: string
  title: string
  children: React.ReactNode
}) {
  return (
    <Reveal>
      <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-28">
        <p className="font-mono text-xs text-brand">{number}</p>
        <h2 id={`${id}-heading`} className="mt-2 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
          {title}
        </h2>
        <div className="mt-6">{children}</div>
      </section>
    </Reveal>
  )
}

function CheckList({
  items,
  columns = false,
  icon = 'check',
}: {
  items: string[]
  columns?: boolean
  icon?: 'check' | 'sparkles'
}) {
  const Icon = icon === 'check' ? Check : Sparkles
  return (
    <ul className={cn('grid gap-3', columns && 'sm:grid-cols-2')}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 leading-relaxed">
          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
            <Icon className="size-3" aria-hidden="true" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  )
}
