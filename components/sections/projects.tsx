import { projects } from '@/src/data/projects'
import { ProjectCard } from '@/components/project-card'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="projects-heading"
            eyebrow="Featured Projects"
            title="Applications I have designed and built"
            description="Full-stack projects built with Next.js, TypeScript and Supabase. Each one is live, so you can explore it yourself."
          />
        </Reveal>

        <div className="mt-12 flex flex-col gap-8 sm:gap-10">
          {projects.map((project, index) => (
            <Reveal key={project.id}>
              <ProjectCard project={project} index={index} priority={index === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
