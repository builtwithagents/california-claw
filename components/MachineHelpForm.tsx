'use client'

import { useEffect, useState } from 'react'
import { AlertCircle } from 'lucide-react'
import { trackEvent } from '@/components/Analytics'

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY

// 16px type, so a phone does not zoom the page when a field takes focus.
const inputStyles =
  'w-full px-4 py-3.5 border-2 border-brand-navy/15 bg-white focus:border-brand-navy outline-none transition-all text-base text-brand-navy placeholder:text-brand-navy/30'

const CODE_PATTERN = /^CC-\d{2}$/i

type Issue = 'out_of_prizes' | 'took_money' | 'not_working' | 'prize_stuck' | 'other'

/** `label` is what the visitor reads; `short` goes in the email subject. */
const issueOptions: { value: Issue; label: string; short: string }[] = [
  { value: 'out_of_prizes', label: "It's out of prizes or running low", short: 'Out of prizes' },
  { value: 'took_money', label: "It took my money and didn't play", short: "Took money, didn't play" },
  { value: 'not_working', label: "It isn't working", short: 'Not working' },
  { value: 'prize_stuck', label: 'A prize is stuck', short: 'Prize stuck' },
  { value: 'other', label: 'Something else', short: 'Something else' },
]

const looksLikeEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

export default function MachineHelpForm() {
  const [issue, setIssue] = useState<Issue | null>(null)
  const [code, setCode] = useState<string | null>(null)
  const [pending, setPending] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Read ?m=CC-07 from the sticker's QR link. Done here rather than with
  // useSearchParams so the page itself stays static.
  useEffect(() => {
    const m = new URLSearchParams(window.location.search).get('m')?.trim()
    if (m && CODE_PATTERN.test(m)) setCode(m.toUpperCase())
  }, [])

  const moneyIssue = issue === 'took_money'

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    if (!ACCESS_KEY) {
      console.error('NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY is not set')
      setError('This form is not set up yet. Please text us at (510) 506-4159.')
      return
    }

    const formData = new FormData(event.currentTarget)
    const location = code ? '' : ((formData.get('location') as string) ?? '').trim()
    const details = ((formData.get('details') as string) ?? '').trim()
    const name = ((formData.get('name') as string) ?? '').trim()
    const contact = ((formData.get('contact') as string) ?? '').trim()

    const chosen = issueOptions.find((o) => o.value === issue)
    if (!chosen) {
      setError('Please pick what happened.')
      return
    }
    if (!code && !location) {
      setError('Please tell us where the machine is.')
      return
    }
    if (chosen.value === 'took_money' && !contact) {
      setError('Please add a phone number or email so we can follow up.')
      return
    }

    setPending(true)

    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Machine issue: ${chosen.short} (${code || location})`,
          from_name: 'California Claw Website',
          ...(looksLikeEmail(contact) ? { replyto: contact } : {}),
          botcheck: formData.get('botcheck') ? 'true' : '',
          Issue: chosen.label,
          'Machine code': code || 'Not provided',
          Location: location || 'Not provided',
          Details: details || 'No details',
          Name: name || 'Not provided',
          'Phone or email': contact || 'Not provided',
        }),
      })

      const result = await res.json()

      if (!res.ok || !result.success) {
        console.error('Web3Forms error:', res.status, result)
        setError('That did not send. Please try again, or text us at (510) 506-4159.')
        return
      }

      // Second copy for our own records. Never blocks or fails the report.
      fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'service',
          issue: chosen.value,
          machine_code: code || '',
          location,
          details,
          name,
          contact,
          page: window.location.pathname,
        }),
      }).catch(() => {})

      trackEvent('machine_issue_reported', { issue: chosen.value, has_code: Boolean(code) })

      setSuccess(true)
    } catch (err) {
      console.error('Web3Forms request failed:', err)
      setError('That did not send. Please try again, or text us at (510) 506-4159.')
    } finally {
      setPending(false)
    }
  }

  if (success) {
    return (
      <div className="bg-white p-6 sm:p-8 shadow-[10px_10px_0_#FDB515]" role="status">
        <h2 className="font-display text-3xl font-extrabold text-brand-navy leading-tight">
          Thanks. We&apos;ve got it.
        </h2>
        <p className="mt-3 text-brand-navy/75 leading-relaxed">
          We check messages every day, 9am to 9pm.
          {moneyIssue && ' We will follow up at the phone or email you gave us.'}
        </p>
      </div>
    )
  }

  return (
    <div className="bg-white p-6 sm:p-8 shadow-[10px_10px_0_#FDB515]">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Honeypot — hidden from users, bots that tick it get rejected by Web3Forms */}
        <input
          type="checkbox"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          style={{ display: 'none' }}
          aria-hidden="true"
        />

        {code && (
          <p className="font-display text-xl font-bold text-brand-navy border-l-4 border-brand-gold pl-3">
            Machine {code}
          </p>
        )}

        <fieldset>
          <legend className="block text-base font-bold text-brand-navy mb-2.5">
            What happened? <span className="text-red-700">*</span>
          </legend>
          <div className="space-y-2">
            {issueOptions.map((option) => (
              <label
                key={option.value}
                className={`flex items-center gap-3 px-4 py-4 border-2 cursor-pointer transition-colors ${
                  issue === option.value
                    ? 'border-brand-navy bg-brand-cream'
                    : 'border-brand-navy/15 hover:border-brand-navy/30'
                }`}
              >
                <input
                  type="radio"
                  name="issueChoice"
                  value={option.value}
                  required
                  checked={issue === option.value}
                  onChange={() => setIssue(option.value)}
                  className="w-5 h-5 accent-brand-navy flex-shrink-0"
                />
                <span className="text-base font-semibold text-brand-navy">{option.label}</span>
              </label>
            ))}
          </div>
          {moneyIssue && (
            <p className="mt-3 text-sm text-brand-navy/75 leading-relaxed">
              Tell us what happened and how to reach you, and we&apos;ll make it right.
            </p>
          )}
        </fieldset>

        {!code && (
          <div>
            <label htmlFor="help-location" className="block text-base font-bold text-brand-navy mb-1.5">
              Where is the machine? <span className="text-red-700">*</span>
            </label>
            <input
              id="help-location"
              name="location"
              type="text"
              required
              autoComplete="off"
              placeholder="Business name and city"
              className={inputStyles}
            />
          </div>
        )}

        <div>
          <label htmlFor="help-details" className="block text-base font-bold text-brand-navy mb-1.5">
            Details <span className="font-normal text-brand-navy/60">(optional)</span>
          </label>
          <textarea
            id="help-details"
            name="details"
            rows={3}
            placeholder="Anything that helps us fix it"
            className={`${inputStyles} resize-none`}
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="help-name" className="block text-base font-bold text-brand-navy mb-1.5">
              Your name <span className="font-normal text-brand-navy/60">(optional)</span>
            </label>
            <input
              id="help-name"
              name="name"
              type="text"
              autoComplete="name"
              className={inputStyles}
            />
          </div>
          <div>
            <label htmlFor="help-contact" className="block text-base font-bold text-brand-navy mb-1.5">
              Phone or email{' '}
              {moneyIssue ? (
                <span className="text-red-700">*</span>
              ) : (
                <span className="font-normal text-brand-navy/60">(optional)</span>
              )}
            </label>
            <input
              id="help-contact"
              name="contact"
              type="text"
              required={moneyIssue}
              autoCapitalize="none"
              autoCorrect="off"
              aria-describedby={moneyIssue ? 'help-contact-note' : undefined}
              className={inputStyles}
            />
            {moneyIssue && (
              <p id="help-contact-note" className="mt-1.5 text-sm text-brand-navy/70">
                We need this to follow up with you.
              </p>
            )}
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 bg-red-50 border-2 border-red-200 p-4 text-red-700 text-sm"
          >
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={pending}
          className="btn-gold w-full px-8 py-4 text-lg disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {pending ? 'Sending...' : 'Send report'}
        </button>
      </form>
    </div>
  )
}
