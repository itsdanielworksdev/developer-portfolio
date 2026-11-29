'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Download, Menu, X } from 'lucide-react'
import { navLinks, resume, sectionHref, site } from '@/lib/site'
import { buttonVariants } from '@/components/ui/button'
import { ThemeToggle } from '@/components/theme-toggle'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const onHomePage = usePathname() === '/'
  const href = (hash: string) => sectionHref(hash, onHomePage)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState(onHomePage ? '#home' : '')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector<HTMLElement>(link.href))
      .filter((section): section is HTMLElement => section !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 768px)')
    const onChange = () => desktop.matches && setOpen(false)
    window.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onChange)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onChange)
    }
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300',
        scrolled || open
          ? 'border-border bg-background/85 backdrop-blur-md'
          : 'border-transparent bg-transparent',
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        <a
          href={href('#home')}
          className="flex items-center gap-2.5 rounded-md font-semibold tracking-tight focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          onClick={() => setOpen(false)}
        >
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-lg bg-foreground font-mono text-xs font-bold text-background"
          >
            DP
          </span>
          <span>{site.name}</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={href(link.href)}
                aria-current={active === link.href ? 'true' : undefined}
                className={cn(
                  'rounded-full px-3.5 py-2 text-sm transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
                  active === link.href
                    ? 'bg-accent text-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {resume.fileUrl && (
            <a
              href={resume.fileUrl}
              download
              className={cn(
                buttonVariants({ variant: 'outline' }),
                'hidden h-10 rounded-full px-5 lg:inline-flex',
              )}
            >
              <Download className="size-4" aria-hidden="true" />
              Download CV
            </a>
          )}
          <a
            href={href('#contact')}
            className={cn(
              buttonVariants(),
              'hidden h-10 rounded-full px-5 sm:inline-flex',
            )}
          >
            Contact Me
          </a>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-border md:hidden focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-border bg-background/95 backdrop-blur-md md:hidden"
      >
        <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={href(link.href)}
                onClick={() => setOpen(false)}
                aria-current={active === link.href ? 'true' : undefined}
                className={cn(
                  'block rounded-lg px-3 py-3 text-base transition-colors',
                  active === link.href
                    ? 'bg-accent text-foreground'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground',
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href={href('#contact')}
              onClick={() => setOpen(false)}
              className={cn(buttonVariants(), 'h-11 w-full rounded-full text-base')}
            >
              Contact Me
            </a>
          </li>
          {resume.fileUrl && (
            <li>
              <a
                href={resume.fileUrl}
                download
                onClick={() => setOpen(false)}
                className={cn(buttonVariants({ variant: 'outline' }), 'h-11 w-full rounded-full text-base')}
              >
                <Download className="size-4" aria-hidden="true" />
                Download CV
              </a>
            </li>
          )}
        </ul>
      </div>
    </header>
  )
}
