export const site = {
  name: 'Daniel Peter',
  title: 'Full-Stack Developer | AI Builder',
  headline: 'Building Modern Web Applications and Practical Digital Solutions.',
  description:
    'Daniel Peter is a Full-Stack Developer and AI Builder creating modern, responsive web applications with Next.js, React, TypeScript, Tailwind CSS, Supabase and PostgreSQL.',
}

export const contact = {
  email: 'itsdanielworks.dev@gmail.com',
  whatsappDisplay: '+234 703 395 7264',
  whatsappUrl: 'https://wa.me/2347033957264',
  linkedinUrl: 'https://www.linkedin.com/in/daniel-peter-0842a5395/',
  githubUrl: 'https://github.com/itsdanielworksdev',
} as const

export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
] as const

export const footerLinks = [
  ...navLinks,
  { href: '#case-studies', label: 'Case Studies' },
  { href: '#resume', label: 'Resume' },
] as const

/**
 * To publish your CV, place the PDF in `public/` (for example `public/daniel-peter-cv.pdf`)
 * and set `fileUrl` to its path, e.g. '/daniel-peter-cv.pdf'. While it is `null`,
 * the Resume section shows a placeholder instead of a download button.
 */
export const resume: { fileUrl: string | null } = {
  fileUrl: '/daniel-peter-cv.pdf',
}

/** Section anchors only resolve on the home page, so other routes link back to `/#section`. */
export function sectionHref(hash: string, onHomePage: boolean) {
  return onHomePage ? hash : `/${hash}`
}
