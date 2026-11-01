export function DesignQuote() {
  return (
    <section aria-label="Interior design quote" className="border-y border-border bg-secondary/60 px-5 py-16 md:px-8 md:py-24">
      <blockquote className="mx-auto max-w-4xl text-center">
        <p className="font-serif text-3xl leading-tight tracking-tight text-foreground md:text-5xl">
          “A well-designed room does more than look beautiful — it makes everyday life feel a little more joyful.”
        </p>
        <cite className="mt-6 block text-xs font-medium uppercase tracking-[0.2em] text-accent not-italic">
          MJ Interiors
        </cite>
      </blockquote>
    </section>
  )
}
