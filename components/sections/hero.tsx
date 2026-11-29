import { ArrowDown, ArrowRight, Download } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { CodeWindow } from '@/components/code-window'
import { resume, site } from '@/lib/site'
import { cn } from '@/lib/utils'

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      <div
        aria-hidden="true"
        className="bg-grid absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <div className="animate-in fade-in slide-in-from-bottom-3 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 font-mono text-xs text-muted-foreground duration-700">
            <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
            {site.title}
          </div>

          <p className="animate-in fade-in slide-in-from-bottom-3 mt-6 text-lg font-medium text-muted-foreground delay-100 duration-700 fill-mode-both">
            {"Hi, I'm "}
            <span className="text-foreground">{site.name}</span>
          </p>

          <h1
            id="home-heading"
            className="animate-in fade-in slide-in-from-bottom-4 mt-3 text-4xl leading-[1.08] font-semibold tracking-tight text-balance delay-150 duration-700 fill-mode-both sm:text-5xl lg:text-6xl"
          >
            Building Modern Web Applications and{' '}
            <span className="text-brand">Practical Digital Solutions.</span>
          </h1>

          <p className="animate-in fade-in slide-in-from-bottom-4 mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground delay-200 duration-700 fill-mode-both sm:text-lg">
            I build responsive web applications, SaaS platforms and useful digital experiences
            using modern web technologies and AI-assisted development tools.
          </p>

          <div className="animate-in fade-in slide-in-from-bottom-4 mt-9 flex flex-col gap-3 delay-300 duration-700 fill-mode-both sm:flex-row">
            <a
              href="#projects"
              className={cn(buttonVariants(), 'group h-12 rounded-full px-6 text-base')}
            >
              View My Projects
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#contact"
              className={cn(
                buttonVariants({ variant: 'outline' }),
                'h-12 rounded-full px-6 text-base',
              )}
            >
              Contact Me
            </a>
            {resume.fileUrl && (
              <a
                href={resume.fileUrl}
                download
                className={cn(
                  buttonVariants({ variant: 'ghost' }),
                  'h-12 rounded-full px-6 text-base',
                )}
              >
                <Download className="size-4" aria-hidden="true" />
                Download CV
              </a>
            )}
          </div>
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-6 delay-300 duration-1000 fill-mode-both">
          <CodeWindow />
        </div>
      </div>

      <div className="mx-auto mt-20 hidden max-w-6xl px-5 sm:px-8 lg:block">
        <a
          href="#about"
          className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowDown className="size-3.5 animate-bounce" aria-hidden="true" />
          Scroll to learn more
        </a>
      </div>
    </section>
  )
}
