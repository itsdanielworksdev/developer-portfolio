import type { AnchorHTMLAttributes } from 'react'

type ExternalLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'target' | 'rel'> & {
  href: string
  hideNewTabHint?: boolean
}

/**
 * Opens in a new tab with `noopener noreferrer` so the destination page
 * cannot access `window.opener` or receive this site's URL as a referrer.
 */
export function ExternalLink({ children, hideNewTabHint = false, ...props }: ExternalLinkProps) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
      {hideNewTabHint ? null : <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  )
}
