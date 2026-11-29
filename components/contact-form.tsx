'use client'

import { startTransition, useActionState, useRef, useState, type FormEvent } from 'react'
import { AlertCircle, CheckCircle2, Info, Loader2, Send } from 'lucide-react'
import { submitContact } from '@/app/actions/contact'
import {
  contactFields,
  emptyContactValues,
  validateContact,
  validateContactField,
  type ContactErrors,
  type ContactField,
  type ContactResult,
  type ContactValues,
} from '@/lib/contact'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const fieldConfig: Record<
  ContactField,
  { label: string; type?: string; autoComplete?: string; placeholder: string; multiline?: boolean }
> = {
  name: { label: 'Name', autoComplete: 'name', placeholder: 'Your full name' },
  email: { label: 'Email', type: 'email', autoComplete: 'email', placeholder: 'you@example.com' },
  subject: { label: 'Subject', placeholder: 'What would you like to discuss?' },
  message: { label: 'Message', placeholder: 'Tell me about your project or opportunity…', multiline: true },
}

const inputClass =
  'w-full rounded-xl border border-input bg-background px-4 py-3 text-base text-foreground transition-colors placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none aria-invalid:border-destructive aria-invalid:ring-destructive/20 sm:text-sm'

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const [values, setValues] = useState<ContactValues>(emptyContactValues)
  const [errors, setErrors] = useState<ContactErrors>({})

  const [result, formAction, pending] = useActionState(
    async (previous: ContactResult, formData: FormData) => {
      const response = await submitContact(previous, formData)
      if (response.status === 'success') setValues(emptyContactValues)
      if (response.status === 'invalid') setErrors(response.errors)
      return response
    },
    { status: 'idle' } as ContactResult,
  )

  function updateField(field: ContactField, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: validateContactField(field, value) }))
    }
  }

  function handleBlur(field: ContactField) {
    if (!values[field]) return
    setErrors((current) => ({ ...current, [field]: validateContactField(field, values[field]) }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateContact(values)
    setErrors(nextErrors)

    const firstInvalid = contactFields.find((field) => nextErrors[field])
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    const formData = new FormData(event.currentTarget)
    startTransition(() => formAction(formData))
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      className="rounded-3xl border border-border bg-card p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {contactFields.map((field) => {
          const config = fieldConfig[field]
          const id = `contact-${field}`
          const errorId = `${id}-error`
          const error = errors[field]
          const shared = {
            id,
            name: field,
            value: values[field],
            placeholder: config.placeholder,
            autoComplete: config.autoComplete,
            required: true,
            'aria-invalid': error ? true : undefined,
            'aria-describedby': error ? errorId : undefined,
            onBlur: () => handleBlur(field),
            className: inputClass,
          }

          return (
            <div key={field} className={cn('flex flex-col gap-2', (field === 'subject' || field === 'message') && 'sm:col-span-2')}>
              <label htmlFor={id} className="text-sm font-medium">
                {config.label}
              </label>
              {config.multiline ? (
                <textarea
                  {...shared}
                  rows={6}
                  className={cn(inputClass, 'resize-y')}
                  onChange={(event) => updateField(field, event.target.value)}
                />
              ) : (
                <input
                  {...shared}
                  type={config.type ?? 'text'}
                  onChange={(event) => updateField(field, event.target.value)}
                />
              )}
              {error ? (
                <p id={errorId} className="flex items-center gap-1.5 text-sm text-destructive">
                  <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                  {error}
                </p>
              ) : null}
            </div>
          )
        })}
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={pending}
          className={cn(buttonVariants(), 'h-12 rounded-full px-6 text-base')}
        >
          {pending ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="size-4" aria-hidden="true" />
          )}
          {pending ? 'Sending…' : 'Send Message'}
        </button>
      </div>

      <div aria-live="polite" className="empty:hidden mt-5">
        {result.status === 'success' ? (
          <FormNotice tone="success" message={result.message} />
        ) : result.status === 'error' ? (
          <FormNotice tone="error" message={result.message} />
        ) : result.status === 'not_configured' ? (
          <FormNotice tone="info" message={result.message} />
        ) : null}
      </div>
    </form>
  )
}

function FormNotice({ tone, message }: { tone: 'success' | 'error' | 'info'; message: string }) {
  const Icon = tone === 'success' ? CheckCircle2 : tone === 'error' ? AlertCircle : Info
  return (
    <p
      className={cn(
        'flex items-start gap-2.5 rounded-xl border p-4 text-sm',
        tone === 'success' && 'border-brand/30 bg-brand/10 text-foreground',
        tone === 'error' && 'border-destructive/30 bg-destructive/10 text-foreground',
        tone === 'info' && 'border-border bg-muted text-foreground',
      )}
    >
      <Icon
        className={cn(
          'mt-0.5 size-4 shrink-0',
          tone === 'success' && 'text-brand',
          tone === 'error' && 'text-destructive',
          tone === 'info' && 'text-muted-foreground',
        )}
        aria-hidden="true"
      />
      {message}
    </p>
  )
}
