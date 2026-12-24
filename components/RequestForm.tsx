'use client'

import { useEffect, useState } from 'react'
import { CheckCircle2, AlertCircle } from 'lucide-react'
import { trackEvent } from '@/components/Analytics'
import { describeAttribution, readAttribution } from '@/lib/attribution'

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY

const inputStyles =
  'w-full px-4 py-3 border-2 border-brand-navy/15 bg-white focus:border-brand-navy outline-none transition-all text-sm text-brand-navy placeholder:text-brand-navy/30'

type RequestType = 'machine' | 'event'

const typeOptions: { value: RequestType; label: string }[] = [
  { value: 'machine', label: 'I want a free machine for my business location' },
  { value: 'event', label: 'I want to rent for an event' },
]

/** Same question the ad lead forms ask, so website and ad leads can be compared. */
const deciderOptions = [
  'Yes, I own it',
  'Yes, I manage it and can approve this',
  'I work there, but someone else decides',
  'No',
]

const heardOptions = [
  'ChatGPT or another AI assistant',
  'Google search',
  'Instagram or Facebook',
  'I saw one of your machines',
  'Someone told me about you',
  'Something else',
]

const OTHER_VENUE = 'Something else'

const copy: Record<RequestType, { title: string; button: string; footer: string; success: string }> = {
  machine: {
    title: 'Request a Free Machine',
    button: 'Request My Free Machine →',
    footer: "We'll reach out within 24 hours.",
    success: "We'll be in touch within 24 hours to discuss placement options.",
  },
  event: {
    title: 'Book Your Event',
    button: 'Request My Rental →',
    footer: "No payment now. We'll confirm availability and pricing within 24 hours.",
    success: "We'll be in touch within 24 hours to lock in your event date.",
  },
}

/** What the fit checker on /fit-check leaves behind (see lib/fitCheck.ts). */
type FitResult = { venueType?: string; score?: number; band?: string }

function readFit(): FitResult | null {
  try {
    const raw = sessionStorage.getItem('cc_fit')
    const parsed = raw ? (JSON.parse(raw) as FitResult) : null
    return parsed && typeof parsed === 'object' ? parsed : null
  } catch {
    return null
  }
}

const field = (formData: FormData, name: string) => ((formData.get(name) as string) ?? '').trim()

const Required = () => <span className="text-red-700">*</span>

export default function RequestForm({
  defaultType = 'machine',
  defaultCity = '',
  venueOptions = [],
  defaultVenueType = '',
}: {
  defaultType?: RequestType
  defaultCity?: string
  /** Names of the kinds of business we have pages for, for the "type of business" list. */
  venueOptions?: string[]
  defaultVenueType?: string
}) {
  const [requestType, setRequestType] = useState<RequestType>(defaultType)
  const [venueType, setVenueType] = useState(defaultVenueType)
  const [pending, setPending] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const c = copy[requestType]
  const isMachine = requestType === 'machine'

  // Someone arriving from the fit checker has already told us their kind of
  // business. Runs once, so it never overrides what they pick here.
  useEffect(() => {
    const fit = readFit()
    if (!defaultVenueType && fit?.venueType) {
      setVenueType(venueOptions.length === 0 || venueOptions.includes(fit.venueType) ? fit.venueType : OTHER_VENUE)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    if (!ACCESS_KEY) {
      console.error('NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY is not set')
      setError('Form is not configured. Please call us directly.')
      return
    }

    const formData = new FormData(event.currentTarget)
    const name = field(formData, 'name')
    const email = field(formData, 'email')
    const phone = field(formData, 'phone')
    const city = field(formData, 'city')
    const notes = field(formData, 'notes')
    const business = field(formData, 'business')
    const decider = field(formData, 'decider')
    const heard = field(formData, 'heard')
    const eventDate = field(formData, 'eventDate')
    const botcheck = Boolean(formData.get('botcheck'))

    if (!name || !email) {
      setError('Please fill in your name and email.')
      return
    }
    if (isMachine && (!business || !phone || !city || !venueType || !decider)) {
      setError('Please fill in the fields marked with a star so we can review your space.')
      return
    }

    const isEvent = requestType === 'event'
    const attribution = readAttribution()
    const fit = isMachine ? readFit() : null
    const [firstName, ...restOfName] = name.split(/\s+/)
    setPending(true)

    // The email notification. Sent from the browser: Web3Forms refuses
    // server-side posts on the free plan.
    const sendEmail = fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        subject: isEvent
          ? `New Event Rental Request from ${name}`
          : `New Free Machine Request from ${name}${business ? ` (${business})` : ''}`,
        from_name: 'California Claw Website',
        replyto: email,
        botcheck: botcheck ? 'true' : '',
        Type: isEvent ? 'Event rental' : 'Free machine for business',
        Name: name,
        Email: email,
        Phone: phone || 'Not provided',
        City: city || 'Not provided',
        ...(isMachine
          ? {
              Business: business,
              'Type of business': venueType,
              'Owner or decision maker': decider,
              ...(fit?.band ? { 'Fit check': `${fit.band}${fit.score != null ? ` (${fit.score} of 90)` : ''}` } : {}),
            }
          : { 'Event date': eventDate || 'Not provided' }),
        'Heard about us': heard || 'Not answered',
        Source: describeAttribution(attribution),
        'Landing page': attribution?.landing_page || 'Unknown',
        Notes: notes || 'No notes',
      }),
    }).then(async (res) => {
      const result = await res.json()
      if (!res.ok || !result.success) throw new Error(`Web3Forms ${res.status}`)
    })

    // The CRM hand-off, so website leads join the same pipeline as ad leads.
    const sendToCrm = fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        kind: 'lead',
        form_name: 'website_request_form',
        lead_type: isEvent ? 'event_rental' : 'free_placement',
        full_name: name,
        first_name: firstName,
        last_name: restOfName.join(' '),
        email,
        phone,
        city,
        company_name: business,
        venue_type: isMachine ? venueType : '',
        decision_maker: isMachine ? decider : '',
        event_date: isEvent ? eventDate : '',
        heard_from: heard,
        notes,
        fit_band: fit?.band ?? '',
        fit_score: fit?.score ?? '',
        page: window.location.pathname,
        ...attribution,
        botcheck,
      }),
    }).then(async (res) => {
      const result = await res.json()
      if (!res.ok || !result.forwarded) throw new Error('not forwarded')
    })

    const [emailed, forwarded] = await Promise.allSettled([sendEmail, sendToCrm])
    setPending(false)

    // One confirmed delivery is enough: the request reached us either way.
    if (emailed.status === 'rejected' && forwarded.status === 'rejected') {
      console.error('Request not delivered:', emailed.reason)
      setError('Failed to send your request. Please try again or call us directly.')
      return
    }

    // GA4 key event + Amplitude event, only once delivery is confirmed.
    trackEvent('generate_lead', {
      form_name: 'request_form',
      lead_type: isEvent ? 'event_rental' : 'free_placement',
      city: city || '(not provided)',
      venue_type: isMachine ? venueType : '(event)',
      decision_maker: isMachine ? decider : '(event)',
      heard_from: heard || '(not answered)',
      source_channel: attribution?.channel ?? '(unknown)',
      ai_source: attribution?.ai_source || '(none)',
      fit_band: fit?.band ?? '(none)',
    })

    setSuccess(true)
  }

  return (
    <div className="bg-white p-8 shadow-[10px_10px_0_#FDB515]">
      {success ? (
        <div className="flex flex-col items-center text-center py-8">
          <CheckCircle2 className="w-8 h-8 text-brand-gold-dark mb-4" />
          <h3 className="font-display text-xl font-bold text-brand-navy mb-2">Request sent</h3>
          <p className="text-brand-navy/70">{c.success}</p>
          {isMachine && (
            <p className="mt-4 text-brand-navy/70">
              To speed things up, text a photo of the spot to{' '}
              <a href="sms:+15105064159" className="font-bold text-brand-navy underline decoration-brand-gold decoration-2 underline-offset-4">
                (510) 506-4159
              </a>
              .
            </p>
          )}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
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

          <h3 className="font-display text-xl font-bold text-brand-navy mb-2">{c.title}</h3>

          {error && (
            <div className="flex items-start gap-2 bg-red-50 border-2 border-red-200 p-4 text-red-700 text-sm">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              {error}
            </div>
          )}

          <fieldset>
            <legend className="block text-sm font-bold text-brand-navy mb-2">
              What are you looking for? <Required />
            </legend>
            <div className="space-y-2">
              {typeOptions.map((option) => (
                <label
                  key={option.value}
                  className={`flex items-center gap-3 px-4 py-3 border-2 cursor-pointer transition-colors ${
                    requestType === option.value
                      ? 'border-brand-navy bg-brand-cream'
                      : 'border-brand-navy/15 hover:border-brand-navy/30'
                  }`}
                >
                  <input
                    type="radio"
                    name="requestTypeChoice"
                    value={option.value}
                    checked={requestType === option.value}
                    onChange={() => setRequestType(option.value)}
                    className="w-4 h-4 accent-brand-navy flex-shrink-0"
                  />
                  <span className="text-sm font-semibold text-brand-navy">{option.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {isMachine && (
            <>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="business" className="block text-sm font-bold text-brand-navy mb-1.5">
                    Business name <Required />
                  </label>
                  <input
                    id="business"
                    name="business"
                    type="text"
                    required
                    autoComplete="organization"
                    placeholder="Sunny's Laundromat"
                    className={inputStyles}
                  />
                </div>
                <div>
                  <label htmlFor="venueType" className="block text-sm font-bold text-brand-navy mb-1.5">
                    Type of business <Required />
                  </label>
                  {venueOptions.length > 0 ? (
                    <select
                      id="venueType"
                      name="venueType"
                      required
                      value={venueType}
                      onChange={(e) => setVenueType(e.target.value)}
                      className={inputStyles}
                    >
                      <option value="" disabled>
                        Choose one
                      </option>
                      {venueOptions.map((v) => (
                        <option key={v} value={v}>
                          {v}
                        </option>
                      ))}
                      <option value={OTHER_VENUE}>{OTHER_VENUE}</option>
                    </select>
                  ) : (
                    <input
                      id="venueType"
                      name="venueType"
                      type="text"
                      required
                      value={venueType}
                      onChange={(e) => setVenueType(e.target.value)}
                      placeholder="Laundromat, pizza place..."
                      className={inputStyles}
                    />
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="decider" className="block text-sm font-bold text-brand-navy mb-1.5">
                  Do you own this business or make decisions for it? <Required />
                </label>
                <select id="decider" name="decider" required defaultValue="" className={inputStyles}>
                  <option value="" disabled>
                    Choose one
                  </option>
                  {deciderOptions.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-bold text-brand-navy mb-1.5">
                Your name <Required />
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Jane Smith"
                className={inputStyles}
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-bold text-brand-navy mb-1.5">
                Email <Required />
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="jane@email.com"
                className={inputStyles}
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="phone" className="block text-sm font-bold text-brand-navy mb-1.5">
                Phone {isMachine && <Required />}
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required={isMachine}
                autoComplete="tel"
                placeholder="(510) 555-0100"
                className={inputStyles}
              />
            </div>
            <div>
              <label htmlFor="city" className="block text-sm font-bold text-brand-navy mb-1.5">
                City {isMachine && <Required />}
              </label>
              <input
                id="city"
                name="city"
                type="text"
                required={isMachine}
                defaultValue={defaultCity}
                placeholder="San Francisco"
                className={inputStyles}
              />
            </div>
          </div>

          {!isMachine && (
            <div>
              <label htmlFor="eventDate" className="block text-sm font-bold text-brand-navy mb-1.5">
                Event date
              </label>
              <input id="eventDate" name="eventDate" type="date" className={inputStyles} />
            </div>
          )}

          <div>
            <label htmlFor="heard" className="block text-sm font-bold text-brand-navy mb-1.5">
              How did you hear about us?
            </label>
            <select id="heard" name="heard" defaultValue="" className={inputStyles}>
              <option value="">Choose one (optional)</option>
              {heardOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="notes" className="block text-sm font-bold text-brand-navy mb-1.5">
              Notes
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              placeholder={
                isMachine
                  ? 'Where would the machine go? How busy does it get?'
                  : 'Anything else we should know?'
              }
              className={`${inputStyles} resize-none`}
            />
          </div>

          <button
            type="submit"
            disabled={pending}
            className="btn-gold w-full px-8 py-3.5 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {pending ? 'Sending...' : c.button}
          </button>

          <p className="text-center text-xs text-brand-navy/65">{c.footer}</p>
        </form>
      )}
    </div>
  )
}
