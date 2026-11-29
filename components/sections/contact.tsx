import { Briefcase, Code2, Layers, Mail, MessageCircle } from 'lucide-react'
import { ContactForm } from '@/components/contact-form'
import { ExternalLink } from '@/components/external-link'
import { GitHubIcon, LinkedInIcon } from '@/components/icons'
import { contact } from '@/lib/site'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const topics = [
  { icon: Code2, label: 'Freelance web application projects' },
  { icon: Layers, label: 'SaaS and e-commerce builds' },
  { icon: Briefcase, label: 'Developer roles and opportunities' },
]

const directLinks = [
  { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}`, external: false },
  { icon: MessageCircle, label: 'WhatsApp', value: contact.whatsappDisplay, href: contact.whatsappUrl, external: true },
  { icon: LinkedInIcon, label: 'LinkedIn', value: 'Daniel Peter', href: contact.linkedinUrl, external: true },
  { icon: GitHubIcon, label: 'GitHub', value: 'itsdanielworksdev', href: contact.githubUrl, external: true },
]

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-border bg-muted/40 py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            id="contact-heading"
            eyebrow="Contact"
            title="Let's Work Together"
            description="Have a project in mind or an opportunity to discuss? I would be happy to hear from you."
          />
          <ul className="mt-10 space-y-4">
            {topics.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 text-sm sm:text-base">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-brand">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </ul>
          <h3 className="mt-10 font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
            Reach me directly
          </h3>
          <ul className="mt-4 space-y-3">
            {directLinks.map(({ icon: Icon, label, value, href, external }) => {
              const content = (
                <>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-brand">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-muted-foreground">{label}</span>
                    <span className="block truncate">{value}</span>
                  </span>
                </>
              )
              const className =
                'flex items-center gap-3 text-sm transition-colors hover:text-brand sm:text-base'
              return (
                <li key={label}>
                  {external ? (
                    <ExternalLink href={href} className={className}>
                      {content}
                    </ExternalLink>
                  ) : (
                    <a href={href} className={className}>
                      {content}
                    </a>
                  )}
                </li>
              )
            })}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
