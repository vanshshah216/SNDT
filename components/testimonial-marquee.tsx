'use client'

import { useState } from 'react'
import type { TestimonialType } from '@/lib/dataStore'

const SHOW_MORE_THRESHOLD = 140

function TestimonialCard({
  item,
  cardKey,
  expandedKey,
  onToggle,
}: {
  item: TestimonialType
  cardKey: string
  expandedKey: string | null
  onToggle: (key: string) => void
}) {
  const isExpanded = expandedKey === cardKey
  const isLong = item.testimonial.length > SHOW_MORE_THRESHOLD

  return (
    <div className="flex-shrink-0 w-full md:w-96 bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-14 h-14 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-white font-bold text-lg">{item.name.charAt(0)}</span>
        </div>
        <div>
          <h3 className="font-bold text-primary">{item.name}</h3>
          <p className="text-sm text-secondary font-semibold">{item.program}</p>
          <p className="text-xs text-muted-foreground">{item.company}</p>
        </div>
      </div>
      <p
        className={`text-foreground text-sm leading-relaxed italic ${
          isExpanded || !isLong ? '' : 'line-clamp-3'
        }`}
      >
        &quot;{item.testimonial}&quot;
      </p>
      {isLong && (
        <button
          onClick={() => onToggle(cardKey)}
          className="mt-2 text-xs font-semibold text-secondary hover:underline"
        >
          {isExpanded ? 'Show less' : 'Show more'}
        </button>
      )}
    </div>
  )
}

export function TestimonialMarquee({ testimonials }: { testimonials: TestimonialType[] }) {
  const [expandedKey, setExpandedKey] = useState<string | null>(null)

  const toggle = (key: string) => {
    setExpandedKey((prev) => (prev === key ? null : key))
  }

  // Pause both rows the moment any card is expanded, so the reader isn't
  // chasing a scrolling card while they're trying to read it.
  const marqueeStyle = expandedKey ? { animationPlayState: 'paused' as const } : undefined

  return (
    <>
      {/* Row 1 - Scroll Left to Right (loop back) */}
      <div className="mb-12 relative">
        <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-muted to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-muted to-transparent z-10 pointer-events-none" />
        <div className="flex gap-6 animate-scroll-left-infinite" style={marqueeStyle}>
          {[...testimonials, ...testimonials].map((item, index) => {
            const cardKey = `row1-${index}`
            return (
              <TestimonialCard
                key={cardKey}
                cardKey={cardKey}
                item={item}
                expandedKey={expandedKey}
                onToggle={toggle}
              />
            )
          })}
        </div>
      </div>

      {/* Row 2 - Scroll Right to Left (loop back) */}
      <div className="relative">
        <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-muted to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-muted to-transparent z-10 pointer-events-none" />
        <div className="flex gap-6 animate-scroll-right-infinite" style={marqueeStyle}>
          {[...testimonials, ...testimonials].map((item, index) => {
            const cardKey = `row2-${index}`
            return (
              <TestimonialCard
                key={cardKey}
                cardKey={cardKey}
                item={item}
                expandedKey={expandedKey}
                onToggle={toggle}
              />
            )
          })}
        </div>
      </div>
    </>
  )
}
