'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { trackEvent } from '@/components/Analytics'
import {
  FIT_STORAGE_KEY,
  evaluateFit,
  fitQuestions,
  fitVerdicts,
  isComplete,
  toStoredFit,
  venueTypeChoices,
  type FitAnswers,
  type FitQuestionId,
  type FitResult,
} from '@/lib/fitCheck'

type Draft = Partial<Record<FitQuestionId, string>>

const total = fitQuestions.length

const promptStyles =
  'block font-display text-2xl font-bold leading-snug text-brand-navy outline-none scroll-mt-28'

const textLinkStyles =
  'text-sm font-bold text-brand-navy underline decoration-brand-gold decoration-2 underline-offset-4 hover:decoration-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2'

/**
 * "Is my business a good fit?" One question at a time, then a plain verdict
 * with reasons. Scoring lives in lib/fitCheck; no points are shown here.
 *
 * `venueNames` comes from the server page so the venue copy in lib/venueTypes
 * stays out of the client bundle.
 */
export default function FitCheck({ venueNames }: { venueNames: string[] }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Draft>({})
  const [result, setResult] = useState<FitResult | null>(null)

  // The prompt or verdict heading, focused after each move so keyboard and
  // screen-reader users land on what changed. Not on first load.
  const headingRef = useRef<HTMLElement | null>(null)
  const moved = useRef(false)
  const advanceTimer = useRef<number | null>(null)

  const question = fitQuestions[step]
  const answered = Boolean(answers[question.id])
  const isLast = step === total - 1

  function clearAdvance() {
    if (advanceTimer.current !== null) {
      window.clearTimeout(advanceTimer.current)
      advanceTimer.current = null
    }
  }

  useEffect(() => clearAdvance, [])

  useEffect(() => {
    if (moved.current) headingRef.current?.focus()
  }, [step, result])

  function goTo(next: number) {
    moved.current = true
    setStep(next)
  }

  /** Move on from the current question, or show the result after the last. */
  function commit(draft: Draft) {
    if (!isLast) {
      goTo(step + 1)
      return
    }

    const complete = draft as Partial<FitAnswers>
    if (!isComplete(complete)) {
      const missing = fitQuestions.findIndex((q) => !draft[q.id])
      if (missing >= 0) goTo(missing)
      return
    }

    const outcome = evaluateFit(complete)
    moved.current = true
    setResult(outcome)

    try {
      window.sessionStorage.setItem(FIT_STORAGE_KEY, JSON.stringify(toStoredFit(complete)))
    } catch {
      // Private mode or storage turned off: the result still shows.
    }
    trackEvent('fit_check_completed', { band: outcome.band, venue_type: complete.venueType })
  }

  /**
   * A tap or mouse click on a row answers and moves on after a beat. Arrow
   * keys only change the selection; Enter or the button moves on.
   */
  function choose(id: FitQuestionId, value: string, viaPointer: boolean) {
    const draft = { ...answers, [id]: value }
    setAnswers(draft)
    if (!viaPointer) return
    clearAdvance()
    advanceTimer.current = window.setTimeout(() => {
      advanceTimer.current = null
      commit(draft)
    }, 180)
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    clearAdvance()
    if (answered) commit(answers)
  }

  function back() {
    clearAdvance()
    if (step > 0) goTo(step - 1)
  }

  function startOver() {
    clearAdvance()
    moved.current = true
    setAnswers({})
    setResult(null)
    setStep(0)
  }

  return (
    <div className="bg-white text-brand-navy p-6 sm:p-8 shadow-[10px_10px_0_#FDB515]">
      <h2 className="sr-only">Fit checker</h2>

      {result ? (
        <FitResultPanel result={result} headingRef={headingRef} onStartOver={startOver} />
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-sm font-bold text-brand-navy/70">
              Question {step + 1} of {total}
            </p>
            {step > 0 && (
              <button type="button" onClick={back} className={textLinkStyles}>
                Back
              </button>
            )}
          </div>

          <div className="mt-3 flex gap-1" aria-hidden="true">
            {fitQuestions.map((q, i) => (
              <span
                key={q.id}
                className={`h-1.5 flex-1 ${i <= step ? 'bg-brand-gold' : 'bg-brand-navy/10'}`}
              />
            ))}
          </div>

          {question.kind === 'select' ? (
            <div className="mt-6">
              <label
                htmlFor="fit-venue-type"
                ref={(el) => {
                  headingRef.current = el
                }}
                tabIndex={-1}
                className={promptStyles}
              >
                {question.prompt}
              </label>
              {question.hint && (
                <p id="fit-venue-type-hint" className="mt-1.5 text-sm text-brand-navy/70">
                  {question.hint}
                </p>
              )}
              <div className="relative mt-4">
                <select
                  id="fit-venue-type"
                  name={question.id}
                  value={answers[question.id] ?? ''}
                  onChange={(e) => choose(question.id, e.target.value, false)}
                  aria-describedby={question.hint ? 'fit-venue-type-hint' : undefined}
                  className="w-full appearance-none rounded-none bg-white border-2 border-brand-navy/15 focus:border-brand-navy outline-none transition-colors pl-4 pr-12 py-3.5 text-base font-semibold text-brand-navy"
                >
                  <option value="" disabled>
                    Choose one
                  </option>
                  {venueTypeChoices(venueNames).map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-navy"
                  aria-hidden="true"
                />
              </div>
            </div>
          ) : (
            <fieldset className="mt-6 min-w-0">
              <legend
                ref={(el) => {
                  headingRef.current = el
                }}
                tabIndex={-1}
                className={promptStyles}
              >
                {question.prompt}
              </legend>
              <div className="mt-4 space-y-2">
                {question.options.map((option) => {
                  const selected = answers[question.id] === option.value
                  return (
                    <label
                      key={option.value}
                      onClick={(e) => {
                        // detail is 0 for clicks the keyboard produces.
                        if (e.detail > 0) choose(question.id, option.value, true)
                      }}
                      className={`flex items-center gap-3 px-4 py-3.5 border-2 cursor-pointer transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-navy has-[:focus-visible]:ring-offset-2 ${
                        selected
                          ? 'border-brand-navy bg-brand-cream'
                          : 'border-brand-navy/15 hover:border-brand-navy/30'
                      }`}
                    >
                      <input
                        type="radio"
                        name={question.id}
                        value={option.value}
                        checked={selected}
                        onChange={() => choose(question.id, option.value, false)}
                        className="w-4 h-4 accent-brand-navy flex-shrink-0 outline-none"
                      />
                      <span className="font-semibold text-brand-navy">{option.label}</span>
                    </label>
                  )
                })}
              </div>
            </fieldset>
          )}

          <button
            type="submit"
            disabled={!answered}
            className="btn-gold w-full mt-6 px-8 py-3.5 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLast ? 'See my result' : 'Next'}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>
      )}
    </div>
  )
}

function FitResultPanel({
  result,
  headingRef,
  onStartOver,
}: {
  result: FitResult
  headingRef: React.MutableRefObject<HTMLElement | null>
  onStartOver: () => void
}) {
  const verdict = fitVerdicts[result.band]
  const positive = result.band === 'strong' || result.band === 'good'

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-sm font-bold text-brand-navy/70">Your result</p>
        <button type="button" onClick={onStartOver} className={textLinkStyles}>
          Start over
        </button>
      </div>

      <h3
        ref={(el) => {
          headingRef.current = el
        }}
        tabIndex={-1}
        className="mt-4 font-display text-3xl sm:text-4xl font-extrabold leading-[1.08] text-brand-navy outline-none scroll-mt-28"
      >
        <span className={positive ? 'highlight-gold' : undefined}>{verdict.heading}</span>
      </h3>
      <p className="mt-3 leading-relaxed text-brand-navy/80">{verdict.body}</p>

      <ReasonList
        title="What works in your favor"
        items={result.favor}
        empty="Nothing in your answers stands out yet."
        rule="border-brand-gold"
        marker="bg-brand-gold"
      />
      <ReasonList
        title="What to think about"
        items={result.consider}
        empty="Nothing in your answers gives us pause."
        rule="border-brand-navy"
        marker="border-2 border-brand-navy"
      />

      <Link href="/get-a-free-machine" className="btn-gold w-full mt-7 px-8 py-3.5">
        {verdict.action}
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </Link>
      <p className="mt-4 text-sm leading-relaxed text-brand-navy/70">
        We reply within 24 hours. Or call or text{' '}
        <a
          href="tel:+15105064159"
          className="font-bold text-brand-navy underline decoration-brand-gold decoration-2 underline-offset-4"
        >
          (510) 506-4159
        </a>
        , open daily 9am to 9pm.
      </p>
    </div>
  )
}

function ReasonList({
  title,
  items,
  empty,
  rule,
  marker,
}: {
  title: string
  items: string[]
  empty: string
  rule: string
  marker: string
}) {
  return (
    <div className={`mt-6 border-t-4 pt-4 ${rule}`}>
      <h4 className="font-display text-lg font-bold text-brand-navy">{title}</h4>
      {items.length > 0 ? (
        <ul className="mt-2 space-y-2">
          {items.map((item) => (
            <li key={item} className="flex items-baseline gap-3 text-[15px] leading-relaxed text-brand-navy/85">
              <span className={`w-2 h-2 flex-shrink-0 translate-y-[-1px] ${marker}`} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-[15px] leading-relaxed text-brand-navy/70">{empty}</p>
      )}
    </div>
  )
}
