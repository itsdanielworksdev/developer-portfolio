import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { SkipLink } from '@/components/skip-link'
import { Hero } from '@/components/sections/hero'
import { About } from '@/components/sections/about'
import { Skills } from '@/components/sections/skills'
import { Projects } from '@/components/sections/projects'
import { CaseStudies } from '@/components/sections/case-studies'
import { Resume } from '@/components/sections/resume'
import { HireMe } from '@/components/sections/hire-me'
import { Contact } from '@/components/sections/contact'

export default function Home() {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <CaseStudies />
        <Resume />
        <HireMe />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
