
'use client'

import { Navigation } from '@/components/navigation'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export default function PlacementsPage() {
  const supabase = createClient()

  const [placements, setPlacements] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPlacements()
  }, [])

  async function fetchPlacements() {
    try {
      const { data, error } = await supabase
        .from('placements')
        .select('*')

      if (error) throw error

      setPlacements(data || [])
    } catch (err) {
      console.error('Placement error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-[35vh] bg-gradient-to-br from-primary via-primary/95 to-primary/90 overflow-hidden pt-20 pb-20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/3 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-secondary/10 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">
            Alumni Success Stories
          </h1>

          <p className="text-lg text-white/90 max-w-3xl mx-auto">
            Meet our graduates making an impact globally
          </p>
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="py-12 bg-background relative">
        <div className="max-w-6xl mx-auto px-4">
          {loading ? (
            <p className="text-center text-muted-foreground">
              Loading placements...
            </p>
          ) : placements.length === 0 ? (
            <p className="text-center text-muted-foreground">
              No placement stories available yet.
            </p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {placements.map((story) => (
                <div
                  key={story.id}
                  className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg hover:border-secondary/50 transition"
                >
                  {/* Image - FULL PHOTO WITHOUT CROPPING */}
                  <div className="relative h-48 bg-gray-100 flex items-center justify-center overflow-hidden">
                    {story.image_url ? (
                      <Image
                        src={story.image_url}
                        alt={story.name || 'Alumni'}
                        width={300}
                        height={350}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <span className="text-sm text-gray-400">
                        No image available
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-primary mb-1">
                      {story.name}
                    </h3>

                    <p className="text-sm font-medium text-secondary mb-3">
                      {story.role}
                    </p>

                    <p className="text-xs text-foreground/60 font-medium mb-3">
                      {story.company && `at ${story.company}`}
                    </p>

                    <p className="text-sm text-foreground/70 leading-relaxed">
                      {story.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
