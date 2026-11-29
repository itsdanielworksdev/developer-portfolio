import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getProjectById, projects } from '@/src/data/projects'
import { site } from '@/lib/site'
import { SkipLink } from '@/components/skip-link'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { HireMe } from '@/components/sections/hire-me'
import { CaseStudyView } from '@/components/case-study/case-study-view'

export function generateStaticParams() {
  return projects.filter((project) => project.caseStudy).map((project) => ({ id: project.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const project = getProjectById(id)
  if (!project?.caseStudy) return {}

  const title = `${project.title} Case Study — ${site.name}`
  return {
    title,
    description: project.caseStudy.summary,
    alternates: { canonical: `/case-studies/${project.id}` },
    openGraph: {
      title,
      description: project.caseStudy.summary,
      type: 'article',
      images: [{ url: project.image.src, alt: project.image.alt }],
    },
  }
}

export default async function CaseStudyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const project = getProjectById(id)
  if (!project?.caseStudy) notFound()

  const studies = projects.filter((item) => item.caseStudy)
  const nextProject = studies[(studies.findIndex((item) => item.id === project.id) + 1) % studies.length]

  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main">
        <CaseStudyView
          project={project}
          caseStudy={project.caseStudy}
          nextProject={nextProject.id === project.id ? undefined : nextProject}
        />
        <HireMe onHomePage={false} />
      </main>
      <SiteFooter onHomePage={false} />
    </>
  )
}
