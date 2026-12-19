
'use client'

import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { createClient } from '@/lib/supabase/client'
import { useEffect, useState } from 'react'

interface FacultyMember {
  id: string
  name: string
  designation: string
  type: string
  image_url: string
  degree?: string
  start_year?: number
}

// FACULTY CARD
function FacultyCard({
  member,
  showDetails = true,
}: {
  member: FacultyMember
  showDetails?: boolean
}) {
  const cardContent = (
    <>
      {/* IMAGE */}
      <div className="w-28 h-28 mb-4">
        <img
          src={member.image_url || '/faculty/default.jpg'}
          alt={member.name}
          loading="lazy"
          className="w-full h-full rounded-full object-cover border-2 border-gray-200 group-hover:scale-105 transition"
        />
      </div>

      {/* NAME */}
      <h3 className="font-semibold text-lg text-gray-900">
        {member.name}
      </h3>

      {/* DETAILS - CURRENT FACULTY ONLY */}
      {showDetails && (
        <>
          {/* DESIGNATION */}
          <p className="text-sm text-yellow-600 mt-1 text-center">
            {member.designation}
          </p>

          {/* DEGREE */}
          {member.degree && (
            <p className="text-xs text-gray-500 mt-1 text-center">
              {member.degree}
            </p>
          )}

          {/* JOINING YEAR */}
          {member.start_year && (
            <p className="text-xs text-gray-400 mt-2">
              Since {member.start_year}
            </p>
          )}

          {/* VIEW PROFILE */}
          <div className="mt-4 text-sm font-medium text-yellow-600 group-hover:tracking-wide transition-all">
            View Profile →
          </div>
        </>
      )}
    </>
  )

  // FORMER FACULTY - DISPLAY ONLY
  if (!showDetails) {
    return (
      <div className="w-full max-w-[280px] bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col items-center text-center">
        {cardContent}
      </div>
    )
  }

  // CURRENT FACULTY - CLICKABLE PROFILE
  return (
    <Link
      href={`/faculty/${member.id}`}
      className="group w-full max-w-[280px] bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col items-center text-center"
    >
      {cardContent}
    </Link>
  )
}

// MAIN FACULTY PAGE
export default function FacultyPage() {
  const supabase = createClient()

  const [faculty, setFaculty] = useState<FacultyMember[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchFaculty()
  }, [])

  async function fetchFaculty() {
    try {
      setLoading(true)
      setError(null)

      const { data, error } = await supabase
        .from('faculty')
        .select('*')

      if (error) throw error

      setFaculty(data || [])
    } catch (err) {
      console.error(err)
      setError('Failed to load faculty')
    } finally {
      setLoading(false)
    }
  }

  // FILTER FACULTY
  const currentFaculty = faculty.filter(
    (f) => f.type === 'current'
  )

  const formerFaculty = faculty.filter(
    (f) => f.type === 'former'
  )

  // CUSTOM ORDER: KAVIT SIR -> DARSHNA OZA -> ANJALI MAM
  const orderedCurrentFaculty = [...currentFaculty].sort((a, b) => {
    const getPriority = (name: string) => {
      const lowerName = name.toLowerCase()

      if (lowerName.includes('kavit')) return 1
      if (lowerName.includes('darsh')) return 2
      if (lowerName.includes('anjali')) return 3

      return 0
    }

    const priorityA = getPriority(a.name)
    const priorityB = getPriority(b.name)

    // Keep other faculty before these three
    if (priorityA === 0 && priorityB === 0) return 0
    if (priorityA === 0) return -1
    if (priorityB === 0) return 1

    return priorityA - priorityB
  })

  return (
    <>
      <Navigation />

      {/* ERROR */}
      {error && (
        <p className="text-center text-red-500">
          {error}
        </p>
      )}

      {/* CONTENT */}
      {loading ? (
        <p className="text-center">Loading...</p>
      ) : (
        <>
          {/* CURRENT FACULTY */}
          <section className="py-12 bg-gray-50">
            <h2 className="text-3xl font-semibold text-center mb-10 text-gray-900">
              Current Faculty
            </h2>

            <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,280px))] justify-center gap-8 px-6 max-w-6xl mx-auto">
              {orderedCurrentFaculty.length > 0 ? (
                orderedCurrentFaculty.map((m) => (
                  <FacultyCard
                    key={m.id}
                    member={m}
                    showDetails={true}
                  />
                ))
              ) : (
                <p className="text-center col-span-full text-gray-500">
                  No current faculty found
                </p>
              )}
            </div>
          </section>

          {/* FORMER FACULTY */}
          <section className="py-12">
            <h2 className="text-3xl font-semibold text-center mb-10 text-gray-900">
              Former Faculty
            </h2>

            <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,280px))] justify-center gap-8 px-6 max-w-6xl mx-auto">
              {formerFaculty.length > 0 ? (
                formerFaculty.map((m) => (
                  <FacultyCard
                    key={m.id}
                    member={m}
                    showDetails={false}
                  />
                ))
              ) : (
                <p className="text-center col-span-full text-gray-500">
                  No former faculty found
                </p>
              )}
            </div>
          </section>
        </>
      )}

      {/* FOOTER */}
      <footer className="text-center py-10 text-gray-500">
        © SNDT
      </footer>
    </>
  )
}
