'use client'

export default function AnimatedHero() {
  return (
    <section className="relative bg-gradient-to-br from-primary via-primary to-primary/80 text-white py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-0" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl -z-0" />

      <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-black leading-tight mb-4">
          SNDT Women's University
        </h1>
        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
          Empowering women through education since 1916 — Department of Gujarati
        </p>
      </div>
    </section>
  )
}
