/**
 * Where a visitor came from, kept in the browser so the lead form can send it
 * along with the request. Nothing here identifies a person: it is the landing
 * page, the referring site's hostname, and any campaign tags on the URL.
 *
 * The first lead for a free placement came from a ChatGPT recommendation, so
 * AI assistants get their own channel instead of hiding inside "referral".
 */

export type Attribution = {
  /** ai, paid, search, social, referral or direct. */
  channel: string
  /** Assistant name when channel is "ai", e.g. "ChatGPT". */
  ai_source: string
  /** Referring hostname only, never the full URL. */
  referrer: string
  landing_page: string
  utm_source: string
  utm_medium: string
  utm_campaign: string
  utm_content: string
  utm_term: string
}

const KEY = 'cc_attr'

const AI_SOURCES: [RegExp, string][] = [
  [/chatgpt|openai/i, 'ChatGPT'],
  [/perplexity/i, 'Perplexity'],
  [/gemini|bard\.google/i, 'Gemini'],
  [/copilot/i, 'Copilot'],
  [/claude\.ai|anthropic/i, 'Claude'],
  [/meta\.ai/i, 'Meta AI'],
  [/grok|(^|\.)x\.ai$/i, 'Grok'],
  [/(^|\.)you\.com$/i, 'You.com'],
  [/phind/i, 'Phind'],
  [/deepseek/i, 'DeepSeek'],
]

const SEARCH = /(^|\.)(google|bing|duckduckgo|yahoo|ecosia|brave)\./i
const SOCIAL = /(^|\.)(facebook|instagram|tiktok|linkedin|youtube|reddit|nextdoor|pinterest)\.|(^|\.)(t\.co|x\.com|fb\.me)$/i

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}

/** Pure, so it can be reasoned about (and tested) without a browser. */
export function classify(referrerUrl: string, search: string, landingPath: string, ownHost: string): Attribution {
  const params = new URLSearchParams(search)
  const utm = (k: string) => (params.get(k) ?? '').slice(0, 120)
  const refHost = hostOf(referrerUrl)
  const referrer = refHost && refHost !== ownHost.replace(/^www\./, '') ? refHost : ''
  const utm_source = utm('utm_source')
  const utm_medium = utm('utm_medium')

  const ai = AI_SOURCES.find(([re]) => re.test(utm_source) || re.test(referrer))
  const paid =
    /cpc|ppc|paid|ads?$/i.test(utm_medium) || params.has('fbclid') || params.has('gclid') || params.has('msclkid')

  let channel = 'direct'
  if (ai) channel = 'ai'
  else if (paid) channel = 'paid'
  else if (SEARCH.test(referrer)) channel = 'search'
  else if (SOCIAL.test(referrer) || SOCIAL.test(`${utm_source}.`)) channel = 'social'
  else if (referrer || utm_source) channel = 'referral'

  return {
    channel,
    ai_source: ai ? ai[1] : '',
    referrer,
    landing_page: landingPath.slice(0, 200),
    utm_source,
    utm_medium,
    utm_campaign: utm('utm_campaign'),
    utm_content: utm('utm_content'),
    utm_term: utm('utm_term'),
  }
}

/** Record how this visit started. Only the first page of a session writes. */
export function captureAttribution(): void {
  try {
    if (sessionStorage.getItem(KEY)) return
    const a = classify(document.referrer, window.location.search, window.location.pathname, window.location.hostname)
    sessionStorage.setItem(KEY, JSON.stringify(a))
  } catch {
    // Storage blocked (private mode, strict settings): the lead still sends, without a source.
  }
}

export function readAttribution(): Attribution | null {
  try {
    const raw = sessionStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Attribution) : null
  } catch {
    return null
  }
}

/** One readable line for the notification email. */
export function describeAttribution(a: Attribution | null): string {
  if (!a) return 'Unknown'
  const parts = [a.channel === 'ai' ? `AI assistant (${a.ai_source})` : a.channel]
  if (a.referrer) parts.push(`from ${a.referrer}`)
  if (a.utm_source) parts.push(`utm_source=${a.utm_source}`)
  if (a.utm_campaign) parts.push(`campaign=${a.utm_campaign}`)
  return parts.join(', ')
}
