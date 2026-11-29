export const contactFields = ['name', 'email', 'subject', 'message'] as const

export type ContactField = (typeof contactFields)[number]
export type ContactValues = Record<ContactField, string>
export type ContactErrors = Partial<Record<ContactField, string>>

export type ContactResult =
  | { status: 'idle' }
  | { status: 'success'; message: string }
  | { status: 'invalid'; errors: ContactErrors }
  | { status: 'not_configured'; message: string }
  | { status: 'error'; message: string }

export const emptyContactValues: ContactValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const limits = {
  name: { min: 2, max: 100 },
  subject: { min: 3, max: 150 },
  message: { min: 10, max: 5000 },
} as const

export function validateContactField(field: ContactField, rawValue: string): string | undefined {
  const value = rawValue.trim()

  if (field === 'email') {
    if (!value) return 'Please enter your email address.'
    if (value.length > 254 || !EMAIL_PATTERN.test(value)) return 'Please enter a valid email address.'
    return undefined
  }

  const { min, max } = limits[field]
  const label = field === 'name' ? 'your name' : field === 'subject' ? 'a subject' : 'a message'

  if (!value) return `Please enter ${label}.`
  if (value.length < min) return `Must be at least ${min} characters.`
  if (value.length > max) return `Must be ${max} characters or fewer.`
  return undefined
}

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  for (const field of contactFields) {
    const error = validateContactField(field, values[field])
    if (error) errors[field] = error
  }
  return errors
}
