'use client'

import { disciplines } from '@/content/disciplines'
import type { ReactElement } from 'react'
import { cloneElement, isValidElement, useState } from 'react'

type Errors = Partial<Record<'name' | 'email' | 'horse' | 'discipline', string>>

const field =
  'mono w-full border-0 border-b border-manila/30 bg-transparent px-0 py-2.5 text-[0.85rem] text-manila outline-none transition-colors placeholder:text-manila/30 focus:border-canary'

export function Apply() {
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const get = (k: string) => String(data.get(k) ?? '').trim()

    const next: Errors = {}
    if (!get('name')) next.name = 'We need a name to call you back.'
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(get('email')))
      next.email = 'Check the email address — that one will bounce.'
    if (!get('horse')) next.horse = 'Tell us what to call him.'
    if (!get('discipline')) next.discipline = 'Pick the closest one.'

    setErrors(next)
    if (Object.keys(next).length) {
      const first = document.getElementById(`f-${Object.keys(next)[0]}`)
      first?.focus()
      return
    }

    /* Prototype: nothing is sent anywhere. */
    setSent(true)
  }

  if (sent) {
    return (
      <div
        role="status"
        className="card-stock perf-top max-w-2xl pt-[11px] text-arena"
      >
        <div className="px-7 py-9 sm:px-9 sm:py-11">
          <p className="label-sm text-hide">Evaluation request</p>
          <p className="display mt-3 text-[2.1rem]">In the book</p>
          <p className="mt-4 max-w-[46ch] text-[1.04rem] leading-relaxed text-arena/75">
            Wade calls people back on Sunday evenings, and he calls everybody
            back. If your horse fits something we have room for, the next step
            is video — a few minutes of him loose, and a few minutes under
            saddle if he is broke.
          </p>
          <p className="mono mt-7 border-t border-arena/25 pt-4 text-[0.72rem] text-arena/55">
            Nothing was actually submitted. This is a prototype.
          </p>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="max-w-3xl">
      <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
        <Field id="name" label="Your name" error={errors.name}>
          <input
            id="f-name"
            name="name"
            className={field}
            placeholder="Dana Kreutzer"
            autoComplete="name"
          />
        </Field>

        <Field id="email" label="Email" error={errors.email}>
          <input
            id="f-email"
            name="email"
            type="email"
            className={field}
            placeholder="you@ranch.com"
            autoComplete="email"
          />
        </Field>

        <Field id="phone" label="Phone" hint="Optional">
          <input
            id="f-phone"
            name="phone"
            type="tel"
            className={field}
            placeholder="(580) 555-0113"
            autoComplete="tel"
          />
        </Field>

        <Field id="horse" label="Horse" error={errors.horse}>
          <input
            id="f-horse"
            name="horse"
            className={field}
            placeholder="Name, age, breeding"
          />
        </Field>

        <Field
          id="discipline"
          label="What you want him to do"
          error={errors.discipline}
        >
          <select
            id="f-discipline"
            name="discipline"
            defaultValue=""
            className={`${field} appearance-none`}
          >
            <option value="" disabled>
              Choose one
            </option>
            {disciplines.map((d) => (
              <option key={d.id} value={d.id} className="bg-arena">
                {d.name}
              </option>
            ))}
            <option value="unsure" className="bg-arena">
              Not sure yet
            </option>
          </select>
        </Field>

        <Field id="when" label="When you would send him">
          <select
            id="f-when"
            name="when"
            defaultValue="fall"
            className={`${field} appearance-none`}
          >
            <option value="now" className="bg-arena">
              As soon as there is a stall
            </option>
            <option value="fall" className="bg-arena">
              Fall set, August
            </option>
            <option value="winter" className="bg-arena">
              January
            </option>
            <option value="later" className="bg-arena">
              Next year
            </option>
          </select>
        </Field>

        <Field
          id="notes"
          label="Anything we should know"
          className="sm:col-span-2"
        >
          <textarea
            id="f-notes"
            name="notes"
            rows={4}
            className={`${field} resize-y leading-relaxed`}
            placeholder="What he has done, what has gone wrong, what you are hoping for."
          />
        </Field>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
        <button
          type="submit"
          className="label bg-canary px-7 py-3.5 text-arena transition-colors hover:bg-manila-2"
        >
          Send it over
        </button>
        <p className="mono max-w-[34ch] text-[0.7rem] leading-relaxed text-manila/45">
          Prototype form — nothing leaves your browser.
        </p>
      </div>
    </form>
  )
}

const steps: [string, string][] = [
  [
    'Sunday evening',
    'Wade returns calls. He returns all of them, including the no.',
  ],
  [
    'Within the week',
    'Video. A few minutes of him loose, and under saddle if he is broke.',
  ],
  [
    'Before he ships',
    'A haul date, a stall, and a written plan for his first ninety days.',
  ],
]

/** What actually happens after the form, so nobody has to wonder. */
export function NextSteps() {
  return (
    <aside className="lg:pt-8">
      <h3 className="label text-canary">What happens next</h3>
      <ol className="mt-5">
        {steps.map(([when, what], i) => (
          <li
            key={when}
            className="border-b border-flag-lit/40 py-4 last:border-0"
          >
            <p className="mono flex items-baseline gap-2.5 text-[0.72rem] text-manila/50">
              <span className="tnum text-manila/30">
                {String(i + 1).padStart(2, '0')}
              </span>
              {when}
            </p>
            <p className="mt-1.5 text-[0.98rem] leading-relaxed text-manila/80">
              {what}
            </p>
          </li>
        ))}
      </ol>
      <p className="mono mt-7 border-t border-flag-lit/40 pt-5 text-[0.74rem] leading-relaxed text-manila/60">
        Or skip all of it and call the barn.
        <a
          href="tel:+18175550142"
          className="mt-2 block text-[0.95rem] text-canary transition-opacity hover:opacity-75"
        >
          (817) 555-0142
        </a>
      </p>
    </aside>
  )
}

function Field({
  id,
  label,
  hint,
  error,
  className = '',
  children,
}: {
  id: string
  label: string
  hint?: string
  error?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={className}>
      <label
        htmlFor={`f-${id}`}
        className="label flex items-baseline justify-between gap-3 text-manila/60"
      >
        {label}
        {hint ? <span className="text-manila/30">{hint}</span> : null}
      </label>
      <div className="mt-1.5">
        {isValidElement(children)
          ? cloneElement(children as ReactElement<Record<string, unknown>>, {
              'aria-invalid': error ? true : undefined,
              'aria-describedby': error ? `err-${id}` : undefined,
            })
          : children}
      </div>
      {error ? (
        <p id={`err-${id}`} className="mono mt-2 text-[0.7rem] text-carbon">
          {error}
        </p>
      ) : null}
    </div>
  )
}
