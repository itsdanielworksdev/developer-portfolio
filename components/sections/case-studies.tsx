import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { projects } from '@/src/data/projects'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const caseStudyTopics = [
  'Problem and overview',
  'Architecture decisions',
  'My contributions',
  'Testing and validation',
  'Limitations and next steps',
]

export function CaseStudies() {
  const studies = projects.filter((project) => project.caseStudy)

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="border-t border-border bg-muted/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="case-studies-heading"
            eyebrow="Project Case Studies"
            title="How each project was planned and built"
            description="A closer look at the thinking behind each application, including what works today and what is still in progress."
          />
          <ul className="flex flex-wrap gap-2 lg:max-w-sm lg:justify-end" aria-label="Each case study covers">
            {caseStudyTopics.map((topic) => (
              <li
                key={topic}
                className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground"
              >
                {topic}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {studies.map((project, index) => (
            <Reveal key={project.id} delay={index * 100}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-colors hover:border-brand/40">
                <div className="relative aspect-[16/9] overflow-hidden border-b border-border bg-muted">
                  <Image
                    src={project.image.src}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 540px, 100vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="font-mono text-xs text-muted-foreground">{project.category}</p>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
                    <Link
                      href={`/case-studies/${project.id}`}
                      className="rounded-md after:absolute after:inset-0 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                    >
                      {project.title} case study
                    </Link>
                  </h3>
                  <p className="mt-3 leading-relaxed text-pretty text-muted-foreground">
                    {project.caseStudy?.summary}
                  </p>
                  <span
                    aria-hidden="true"
                    className="mt-6 inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-brand md:mt-auto"
                  >
                    Read the case study
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
