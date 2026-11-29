import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check, Info } from 'lucide-react'
import { getCaseStudyHref, type Project } from '@/src/data/projects'
import { buttonVariants } from '@/components/ui/button'
import { GitHubIcon } from '@/components/icons'
import { ExternalLink } from '@/components/external-link'
import { cn } from '@/lib/utils'

export function ProjectCard({
  project,
  index,
  priority = false,
}: {
  project: Project
  index: number
  priority?: boolean
}) {
  const headingId = `project-${project.id}-title`
  const reversed = index % 2 === 1
  const caseStudyHref = getCaseStudyHref(project)

  return (
    <article
      aria-labelledby={headingId}
      className="group grid overflow-hidden rounded-3xl border border-border bg-card transition-colors hover:border-brand/40 lg:grid-cols-2"
    >
      <ExternalLink
        href={project.liveUrl}
        hideNewTabHint
        tabIndex={-1}
        aria-hidden="true"
        className={cn(
          'relative block bg-muted/60 p-5 sm:p-8',
          reversed && 'lg:order-2',
        )}
      >
        <div className="overflow-hidden rounded-xl border border-border bg-background shadow-lg shadow-black/5 dark:shadow-black/30">
          <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
            <span className="size-2 rounded-full bg-foreground/15" />
            <span className="size-2 rounded-full bg-foreground/15" />
            <span className="size-2 rounded-full bg-foreground/15" />
            <span className="ml-2 truncate font-mono text-[11px] text-muted-foreground">
              {new URL(project.liveUrl).host}
            </span>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              priority={priority}
              sizes="(min-width: 1024px) 560px, (min-width: 640px) 90vw, 100vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </ExternalLink>

      <div className="flex flex-col p-6 sm:p-8 lg:p-10">
        <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
          <span className="text-brand">{String(index + 1).padStart(2, '0')}</span>
          <span className="h-px w-6 bg-border" aria-hidden="true" />
          <span>{project.category}</span>
        </div>

        <h3 id={headingId} className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-4 leading-relaxed text-pretty text-muted-foreground">
          {project.description}
        </p>

        <h4 className="mt-7 font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
          Key features
        </h4>
        <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
          {project.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-sm">
              <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-7 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-md bg-secondary px-2.5 py-1 font-mono text-xs text-secondary-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>

        {project.note ? (
          <p className="mt-6 flex items-start gap-2 rounded-xl border border-border bg-muted/50 p-3 text-sm text-muted-foreground">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {project.note}
          </p>
        ) : null}

        <div className="mt-8 flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap lg:mt-auto lg:pt-8">
          <ExternalLink
            href={project.liveUrl}
            hideNewTabHint
            className={cn(buttonVariants(), 'h-11 w-full rounded-full px-5 sm:w-auto')}
          >
            Live Demo
            <ArrowUpRight className="size-4" aria-hidden="true" />
            <span className="sr-only">of {project.title} (opens in a new tab)</span>
          </ExternalLink>
          <ExternalLink
            href={project.githubUrl}
            hideNewTabHint
            className={cn(
              buttonVariants({ variant: 'outline' }),
              'h-11 w-full rounded-full px-5 sm:w-auto',
            )}
          >
            <GitHubIcon className="size-4" />
            GitHub Repository
            <span className="sr-only">for {project.title} (opens in a new tab)</span>
          </ExternalLink>
        </div>

        {caseStudyHref ? (
          <Link
            href={caseStudyHref}
            className="mt-5 inline-flex items-center gap-1.5 self-start rounded-md text-sm font-medium text-brand underline-offset-4 hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            Read the case study
            <span className="sr-only">for {project.title}</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        ) : null}
      </div>
    </article>
  )
}
