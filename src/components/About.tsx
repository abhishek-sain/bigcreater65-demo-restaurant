import { Flame } from 'lucide-react'

export function About() {
  return (
    <section id="about" className="mx-auto max-w-4xl px-5 py-20 text-center">
      <Flame className="mx-auto h-8 w-8 text-[var(--color-accent)]" aria-hidden="true" />
      <h2 className="mt-4 text-3xl font-bold">Our Story</h2>
      <p className="mx-auto mt-4 max-w-xl text-[var(--color-muted)]">
        THE URBAN PLATE began with one idea: cook over fire, source from nearby farms, and change the menu as often
        as the seasons do. Every dish on our table starts with a conversation with the people who grow our
        ingredients.
      </p>
    </section>
  )
}
