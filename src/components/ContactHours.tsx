import { Clock, MapPin, Phone } from 'lucide-react'

const hours = [
  ['Mon – Thu', '12:00 PM – 11:00 PM'],
  ['Fri – Sat', '12:00 PM – 12:00 AM'],
  ['Sunday', '11:00 AM – 10:00 PM'],
]

export function ContactHours() {
  return (
    <section id="contact" className="mx-auto max-w-4xl px-5 py-20">
      <div className="grid gap-8 sm:grid-cols-3">
        <div>
          <Clock className="h-6 w-6 text-[var(--color-accent)]" aria-hidden="true" />
          <h3 className="mt-3 text-sm font-semibold">Opening Hours</h3>
          <ul className="mt-2 space-y-1 text-sm text-[var(--color-muted)]">
            {hours.map(([d, h]) => (
              <li key={d} className="flex justify-between gap-2">
                <span>{d}</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <MapPin className="h-6 w-6 text-[var(--color-accent)]" aria-hidden="true" />
          <h3 className="mt-3 text-sm font-semibold">Location</h3>
          <p className="mt-2 text-sm text-[var(--color-muted)]">
            A placeholder location for this demo &mdash; a real address would appear here on a live restaurant site.
          </p>
        </div>
        <div>
          <Phone className="h-6 w-6 text-[var(--color-accent)]" aria-hidden="true" />
          <h3 className="mt-3 text-sm font-semibold">Get in Touch</h3>
          <p className="mt-2 text-sm text-[var(--color-muted)]">
            Questions about this demo? Reach the team behind it at{' '}
            <a href="https://abhishek-sain.github.io/bigcreater65/contact/" className="text-[var(--color-accent)] hover:underline" target="_blank" rel="noopener noreferrer">
              BIGCREATER65
            </a>.
          </p>
        </div>
      </div>
    </section>
  )
}
