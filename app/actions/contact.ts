'use server'

import {
  contactFields,
  validateContact,
  type ContactResult,
  type ContactValues,
} from '@/lib/contact'

/**
 * Delivery is intentionally opt-in. Set CONTACT_FORM_ENDPOINT to any service
 * that accepts a JSON POST (for example a free Formspree form endpoint) to
 * start receiving messages. Until then, the form reports that delivery is not
 * configured rather than pretending a message was sent.
 */
export async function submitContact(
  _prev: ContactResult,
  formData: FormData,
): Promise<ContactResult> {
  const values = Object.fromEntries(
    contactFields.map((field) => [field, String(formData.get(field) ?? '').trim()]),
  ) as ContactValues

  const errors = validateContact(values)
  if (Object.keys(errors).length > 0) {
    return { status: 'invalid', errors }
  }

  const endpoint = process.env.CONTACT_FORM_ENDPOINT
  if (!endpoint) {
    return {
      status: 'not_configured',
      message:
        'Your message looks good, but online delivery has not been set up yet, so it was not sent.',
    }
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(values),
      signal: AbortSignal.timeout(10000),
    })

    if (!response.ok) {
      return {
        status: 'error',
        message: 'Your message could not be delivered. Please try again later.',
      }
    }

    return { status: 'success', message: 'Thank you. Your message has been sent.' }
  } catch {
    return {
      status: 'error',
      message: 'Your message could not be delivered. Please try again later.',
    }
  }
}
