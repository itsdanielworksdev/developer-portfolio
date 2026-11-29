import Image from 'next/image'
import type { CaseStudyScreenshot } from '@/src/data/projects'
import { cn } from '@/lib/utils'

export function CaseStudyGallery({ screenshots }: { screenshots: CaseStudyScreenshot[] }) {
  const desktop = screenshots.filter((shot) => shot.device === 'desktop')
  const mobile = screenshots.filter((shot) => shot.device === 'mobile')

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_15rem] md:items-start">
      <div className="grid gap-6">
        {desktop.map((shot) => (
          <Screenshot key={shot.src} shot={shot} />
        ))}
      </div>
      {mobile.length > 0 ? (
        <div className="mx-auto grid w-full max-w-60 gap-6 md:sticky md:top-28">
          {mobile.map((shot) => (
            <Screenshot key={shot.src} shot={shot} />
          ))}
        </div>
      ) : null}
    </div>
  )
}

function Screenshot({ shot }: { shot: CaseStudyScreenshot }) {
  const isMobile = shot.device === 'mobile'
  return (
    <figure>
      <div
        className={cn(
          'overflow-hidden border border-border bg-muted shadow-sm',
          isMobile ? 'rounded-[1.75rem] p-1.5' : 'rounded-2xl',
        )}
      >
        {isMobile ? null : (
          <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-border bg-card px-4 py-2.5">
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
          </div>
        )}
        <Image
          src={shot.src}
          alt={shot.alt}
          width={isMobile ? 390 : 1440}
          height={isMobile ? 844 : 900}
          sizes={isMobile ? '240px' : '(min-width: 1024px) 640px, (min-width: 768px) 60vw, 100vw'}
          className={cn('h-auto w-full', isMobile && 'rounded-[1.35rem]')}
        />
      </div>
      <figcaption className="mt-3 text-sm text-muted-foreground">{shot.caption}</figcaption>
    </figure>
  )
}
