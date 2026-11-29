import { footerLinks, sectionHref, site } from '@/lib/site'
import { projects } from '@/src/data/projects'
import { GitHubIcon } from '@/components/icons'
import { ExternalLink } from '@/components/external-link'

export function SiteFooter({ onHomePage = true }: { onHomePage?: boolean }) {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <p className="flex items-center gap-2.5 font-semibold tracking-tight">
            <span
              aria-hidden="true"
              className="flex size-8 items-center justify-center rounded-lg bg-foreground font-mono text-xs font-bold text-background"
            >
              DP
            </span>
            {site.name}
          </p>
          <p className="mt-3 text-sm text-muted-foreground">{site.title}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
            Navigation
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-2">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={sectionHref(link.href, onHomePage)}
                  className="text-sm text-foreground/80 transition-colors hover:text-brand"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
            Project repositories
          </h2>
          <ul className="mt-4 space-y-2">
            {projects.map((project) => (
              <li key={project.id}>
                <ExternalLink
                  href={project.githubUrl}
                  className="inline-flex items-center gap-2 text-sm text-foreground/80 transition-colors hover:text-brand"
                >
                  <GitHubIcon className="size-4" />
                  {project.title} GitHub repository
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-5 py-6 text-sm text-muted-foreground sm:px-8">
          {`© ${year} ${site.name}. All rights reserved.`}
        </p>
      </div>
    </footer>
  )
}
