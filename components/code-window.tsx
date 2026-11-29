type Token = { text: string; tone?: 'key' | 'string' | 'keyword' | 'punct' | 'fn' | 'comment' }

const lines: Token[][] = [
  [{ text: '// developer.ts', tone: 'comment' }],
  [
    { text: 'const ', tone: 'keyword' },
    { text: 'developer', tone: 'fn' },
    { text: ' = {', tone: 'punct' },
  ],
  [
    { text: '  name', tone: 'key' },
    { text: ': ', tone: 'punct' },
    { text: "'Daniel Peter'", tone: 'string' },
    { text: ',', tone: 'punct' },
  ],
  [
    { text: '  role', tone: 'key' },
    { text: ': ', tone: 'punct' },
    { text: "'Full-Stack Developer | AI Builder'", tone: 'string' },
    { text: ',', tone: 'punct' },
  ],
  [
    { text: '  stack', tone: 'key' },
    { text: ': [', tone: 'punct' },
  ],
  [
    { text: "    'Next.js'", tone: 'string' },
    { text: ', ', tone: 'punct' },
    { text: "'React'", tone: 'string' },
    { text: ', ', tone: 'punct' },
    { text: "'TypeScript'", tone: 'string' },
    { text: ',', tone: 'punct' },
  ],
  [
    { text: "    'Tailwind CSS'", tone: 'string' },
    { text: ', ', tone: 'punct' },
    { text: "'Supabase'", tone: 'string' },
    { text: ',', tone: 'punct' },
  ],
  [
    { text: "    'PostgreSQL'", tone: 'string' },
    { text: ',', tone: 'punct' },
  ],
  [{ text: '  ],', tone: 'punct' }],
  [
    { text: '  builds', tone: 'key' },
    { text: ': [', tone: 'punct' },
    { text: "'Web apps'", tone: 'string' },
    { text: ', ', tone: 'punct' },
    { text: "'SaaS'", tone: 'string' },
    { text: ', ', tone: 'punct' },
    { text: "'E-commerce'", tone: 'string' },
    { text: '],', tone: 'punct' },
  ],
  [
    { text: '  workflow', tone: 'key' },
    { text: ': ', tone: 'punct' },
    { text: "'AI-assisted development'", tone: 'string' },
    { text: ',', tone: 'punct' },
  ],
  [{ text: '}', tone: 'punct' }],
]

const toneClass: Record<NonNullable<Token['tone']>, string> = {
  key: 'text-sky-700 dark:text-sky-300',
  string: 'text-brand',
  keyword: 'text-violet-700 dark:text-violet-300',
  punct: 'text-muted-foreground',
  fn: 'text-foreground',
  comment: 'text-muted-foreground/80 italic',
}

export function CodeWindow() {
  return (
    <figure className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-4 -z-10 rounded-[2rem] bg-brand/10 blur-2xl"
      />
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl shadow-black/5 dark:shadow-black/30">
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <span className="size-2.5 rounded-full bg-foreground/15" aria-hidden="true" />
          <span className="size-2.5 rounded-full bg-foreground/15" aria-hidden="true" />
          <span className="size-2.5 rounded-full bg-foreground/15" aria-hidden="true" />
          <span className="ml-3 font-mono text-xs text-muted-foreground">developer.ts</span>
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 sm:p-6 sm:text-sm sm:leading-7">
          <code>
            {lines.map((line, index) => (
              <span key={index} className="flex">
                <span
                  className="mr-5 inline-block w-5 shrink-0 text-right text-muted-foreground/50 select-none"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <span>
                  {line.map((token, tokenIndex) => (
                    <span key={tokenIndex} className={token.tone ? toneClass[token.tone] : undefined}>
                      {token.text}
                    </span>
                  ))}
                </span>
              </span>
            ))}
          </code>
        </pre>
      </div>
      <figcaption className="sr-only">
        A code snippet describing Daniel Peter as a Full-Stack Developer and AI Builder working
        with Next.js, React, TypeScript, Tailwind CSS, Supabase and PostgreSQL.
      </figcaption>
    </figure>
  )
}
