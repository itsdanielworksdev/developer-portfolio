import { ArrowRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { Reveal } from '@/components/reveal'
import { sectionHref } from '@/lib/site'
import { cn } from '@/lib/utils'

export function HireMe({ onHomePage = true }: { onHomePage?: boolean }) {
  return (
    <section aria-labelledby="hire-me-heading" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-foreground px-6 py-12 text-background sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] bg-[size:48px_48px] opacity-[0.04]"
            />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium tracking-widest text-background/60 uppercase">
                  Hire Me
                </p>
                <h2
                  id="hire-me-heading"
                  className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
                >
                  Need a developer for your next web application?
                </h2>
                <p className="mt-4 leading-relaxed text-pretty text-background/70 sm:text-lg">
                  I am open to freelance projects and developer roles. Tell me about your idea,
                  product or team, and I will get back to you.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
                <a
                  href={sectionHref('#contact', onHomePage)}
                  className={cn(
                    buttonVariants({ size: 'lg' }),
                    'h-12 rounded-full bg-background px-7 text-base text-foreground hover:bg-background/90',
                  )}
                >
                  Hire Me
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href={sectionHref('#resume', onHomePage)}
                  className={cn(
                    buttonVariants({ size: 'lg', variant: 'outline' }),
                    'h-12 rounded-full border-background/25 bg-transparent px-7 text-base text-background hover:bg-background/10 hover:text-background dark:border-background/25 dark:bg-transparent dark:hover:bg-background/10',
                  )}
                >
                  View Resume
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
