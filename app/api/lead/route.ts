import { NextResponse } from 'next/server'

/**
 * Hands website requests to the CRM (GoHighLevel), so they land in the same
 * pipeline, alerts and lead-quality feedback as leads from ads. The browser
 * still emails the request through Web3Forms; this runs alongside it.
 *
 * It forwards to an inbound webhook whose URL lives in an environment
 * variable, never in the repo:
 *   GHL_LEAD_WEBHOOK_URL     placement and rental requests
 *   GHL_SERVICE_WEBHOOK_URL  machine problem reports from /help (optional)
 * With no URL set it accepts the request and forwards nothing, so the site
 * works before the CRM side is connected.
 */

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const MAX_FIELDS = 40
const MAX_VALUE = 2000
const KEY_RE = /^[a-z][a-z0-9_]{0,39}$/
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// Best-effort brake on scripted spam. Each server instance keeps its own
// count, which is enough to stop one client hammering the webhook.
const WINDOW_MS = 60_000
const MAX_PER_WINDOW = 8
const hits = new Map<string, number[]>()

function limited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > MAX_PER_WINDOW
}

function clean(body: Record<string, unknown>): Record<string, string> {
  const out: Record<string, string> = {}
  for (const [key, value] of Object.entries(body).slice(0, MAX_FIELDS)) {
    if (!KEY_RE.test(key)) continue
    if (typeof value === 'string') out[key] = value.trim().slice(0, MAX_VALUE)
    else if (typeof value === 'number' || typeof value === 'boolean') out[key] = String(value)
  }
  return out
}

const reply = (body: Record<string, unknown>, status = 200) => NextResponse.json(body, { status })

export async function POST(request: Request) {
  // Browsers send Origin on cross-site POSTs; refuse those. Same-site
  // requests and server-to-server checks (no Origin) pass.
  const origin = request.headers.get('origin')
  const host = request.headers.get('host')
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) return reply({ ok: false, error: 'forbidden' }, 403)
    } catch {
      return reply({ ok: false, error: 'forbidden' }, 403)
    }
  }

  let raw: unknown
  try {
    raw = await request.json()
  } catch {
    return reply({ ok: false, error: 'invalid_json' }, 400)
  }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return reply({ ok: false, error: 'invalid_body' }, 400)
  }
  const body = raw as Record<string, unknown>

  // Honeypot: tell the bot it worked and drop it.
  if (body.botcheck) return reply({ ok: true, forwarded: false })

  const kind = body.kind === 'service' ? 'service' : 'lead'
  const fields = clean(body)
  delete fields.botcheck
  delete fields.kind

  if (kind === 'lead') {
    const hasEmail = EMAIL_RE.test(fields.email ?? '')
    const hasPhone = (fields.phone ?? '').replace(/\D/g, '').length >= 7
    if (!hasEmail && !hasPhone) return reply({ ok: false, error: 'contact_required' }, 400)
  } else if (!fields.issue) {
    return reply({ ok: false, error: 'issue_required' }, 400)
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (limited(ip)) return reply({ ok: false, error: 'slow_down' }, 429)

  const url = kind === 'service' ? process.env.GHL_SERVICE_WEBHOOK_URL : process.env.GHL_LEAD_WEBHOOK_URL
  if (!url || !url.startsWith('https://')) return reply({ ok: true, forwarded: false })

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...fields,
        kind,
        site: 'californiaclaw.com',
        received_at: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(6000),
    })
    if (!res.ok) console.error('Lead webhook answered', res.status)
    return reply({ ok: true, forwarded: res.ok })
  } catch (err) {
    // Never log the payload: it holds a person's contact details.
    console.error('Lead webhook failed:', err instanceof Error ? err.name : 'unknown')
    return reply({ ok: true, forwarded: false })
  }
}
