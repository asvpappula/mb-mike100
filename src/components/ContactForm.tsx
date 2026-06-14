import { useRef, useState, type FormEvent } from 'react'
import { Check } from './Icons'
import { site } from '@/data/site'

/**
 * FRONTEND-ONLY contact form with client-side validation.
 *
 * TODO (wire a backend before launch): submit to one of —
 *   - Formspree:  POST https://formspree.io/f/XXXX
 *   - Netlify Forms: add `data-netlify="true"` + a hidden form-name
 *   - Resend / custom API route
 * Right now a valid submit just shows the success state; nothing is sent.
 */

const inquiryTypes = ['Booking', 'Haircut', 'Beard / Shave', 'Group / Event', 'Other'] as const

interface FormState {
  name: string
  email: string
  phone: string
  inquiry: string
  date: string
  message: string
  consent: boolean
  company: string // honeypot
}

type Errors = Partial<Record<keyof FormState, string>>

const empty: FormState = {
  name: '',
  email: '',
  phone: '',
  inquiry: '',
  date: '',
  message: '',
  consent: false,
  company: '',
}

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(s: FormState): Errors {
  const e: Errors = {}
  if (s.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!emailRe.test(s.email.trim())) e.email = 'Enter a valid email address.'
  if (s.phone.trim() && s.phone.replace(/[^\d]/g, '').length < 7)
    e.phone = 'That phone number looks too short.'
  if (!s.inquiry) e.inquiry = 'Pick what your message is about.'
  if (s.message.trim().length < 10) e.message = 'Tell us a little more (10+ characters).'
  if (!s.consent) e.consent = 'Please agree before sending.'
  return e
}

const fieldBase =
  'mt-2 w-full rounded-md border bg-surface/60 px-4 py-3 text-sm text-ink placeholder:text-ink-faint transition-colors focus:border-brass focus:outline-none'

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    if (form.company) return // honeypot tripped — silently ignore
    const e = validate(form)
    setErrors(e)
    if (Object.keys(e).length > 0) {
      // Focus the first invalid field by id (the new aria-invalid attrs aren't in
      // the DOM yet this tick, so query the known field order instead).
      const order: (keyof FormState)[] = ['name', 'email', 'phone', 'inquiry', 'message', 'consent']
      const firstKey = order.find((k) => e[k])
      if (firstKey) document.getElementById(firstKey)?.focus()
      return
    }
    // TODO: replace with a real submission (Formspree / Netlify / Resend).
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="card flex flex-col items-center gap-4 p-10 text-center" role="status" aria-live="polite">
        <span className="grid h-14 w-14 place-items-center rounded-full border border-brass/40 bg-brass/10 text-brass">
          <Check width={26} height={26} />
        </span>
        <h2 className="text-2xl">Message ready to send</h2>
        <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
          Thanks, {form.name.split(' ')[0] || 'friend'}. This demo form doesn&rsquo;t actually send
          yet, so for a quick reply, message the shop directly.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(empty)
            setSubmitted(false)
          }}
          className="btn-ghost btn-sm mt-2"
        >
          Send another
        </button>
      </div>
    )
  }

  const err = (k: keyof FormState) =>
    errors[k] ? (
      <p id={`${k}-error`} role="alert" className="mt-1.5 text-xs text-accent">
        {errors[k]}
      </p>
    ) : null

  const aria = (k: keyof FormState) => ({
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `${k}-error` : undefined,
  })

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="card p-6 sm:p-8">
      {/* honeypot (hidden from users + AT) */}
      <div className="absolute left-[-9999px]" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input
          id="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.company}
          onChange={(e) => update('company', e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-ink">
            Name <span className="text-accent">*</span>
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            className={`${fieldBase} ${errors.name ? 'border-accent/60' : 'border-line/15'}`}
            {...aria('name')}
          />
          {err('name')}
        </div>

        <div>
          <label htmlFor="email" className="text-sm font-medium text-ink">
            Email <span className="text-accent">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@email.com"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            className={`${fieldBase} ${errors.email ? 'border-accent/60' : 'border-line/15'}`}
            {...aria('email')}
          />
          {err('email')}
        </div>

        <div>
          <label htmlFor="phone" className="text-sm font-medium text-ink">
            Phone <span className="text-ink-faint">(optional)</span>
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+60 ..."
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            className={`${fieldBase} ${errors.phone ? 'border-accent/60' : 'border-line/15'}`}
            {...aria('phone')}
          />
          {err('phone')}
        </div>

        <div>
          <label htmlFor="inquiry" className="text-sm font-medium text-ink">
            About <span className="text-accent">*</span>
          </label>
          <select
            id="inquiry"
            value={form.inquiry}
            onChange={(e) => update('inquiry', e.target.value)}
            className={`${fieldBase} ${errors.inquiry ? 'border-accent/60' : 'border-line/15'}`}
            {...aria('inquiry')}
          >
            <option value="" disabled>
              Choose one…
            </option>
            {inquiryTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {err('inquiry')}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="date" className="text-sm font-medium text-ink">
            Preferred date <span className="text-ink-faint">(optional)</span>
          </label>
          <input
            id="date"
            type="date"
            value={form.date}
            onChange={(e) => update('date', e.target.value)}
            className={`${fieldBase} border-line/15 [color-scheme:dark]`}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="text-sm font-medium text-ink">
            Message <span className="text-accent">*</span>
          </label>
          <textarea
            id="message"
            rows={5}
            placeholder="What are you after? A skin fade, a beard tidy-up, a group booking…"
            value={form.message}
            onChange={(e) => update('message', e.target.value)}
            className={`${fieldBase} resize-y ${errors.message ? 'border-accent/60' : 'border-line/15'}`}
            {...aria('message')}
          />
          {err('message')}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="consent" className="flex items-start gap-3 text-sm text-ink-muted">
          <input
            id="consent"
            type="checkbox"
            checked={form.consent}
            onChange={(e) => update('consent', e.target.checked)}
            className="mt-0.5 h-5 w-5 shrink-0 rounded border-line/30 bg-surface accent-brass"
            {...aria('consent')}
          />
          <span>
            I agree to {site.name} storing my details so they can reply to this message.{' '}
            <span className="text-accent">*</span>
          </span>
        </label>
        {err('consent')}
      </div>

      <button type="submit" className="btn-primary mt-7 w-full sm:w-auto">
        Send message
      </button>
      <p className="mt-3 text-xs text-ink-faint">
        Prefer to talk now? Call or message the shop directly.
      </p>
    </form>
  )
}
