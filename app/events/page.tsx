'use client'

import { Navigation } from '@/components/navigation'
import { useState, useEffect } from 'react'
import { Calendar, MapPin, X, Play, ArrowLeft, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react'
import { DataStore, EventType } from '@/lib/dataStore'

interface ActivityItem {
  id: string
  title: string
  date: string
  location: string
  description: string
  fullDescription: string
  image: string
  gallery: string[]
}

const ACTIVITIES: ActivityItem[] = [
  {
    id: 'ashvajyot-womens-theatre',
    title: "Ashvajyot Women's Theatre",
    date: 'Ongoing Initiative',
    location: 'Department of Gujarati, SNDT Women\'s University',
    description:
      "An initiative of the Gujarati Department, giving students a creative platform to explore theatre through acting, direction, music, dance, Bhavai and monologues.",
    fullDescription:
      "Ashvajyot Women's Theatre, an initiative of the Gujarati Department, provides a creative platform for students to explore theatre through acting, direction, music, dance, Bhavai, monologues and other theatrical performances. Students actively participate in every aspect of production — script reading, direction, acting, dialogue delivery, music, dance, stage make-up, costume design and stage management are undertaken by the students. The theatre has presented performances across Mumbai and at various places, including Pune and Wardha, earning awards and prizes worth up to \u20b960,000. It fosters creativity, teamwork, leadership and confidence while promoting Gujarati language, literature and performing arts.",
    image: '/activities/ashvajyot/photo-01.jpg',
    gallery: [
      '/activities/ashvajyot/photo-01.jpg',
      '/activities/ashvajyot/photo-02.jpg',
      '/activities/ashvajyot/photo-03.jpg',
      '/activities/ashvajyot/photo-04.jpg',
      '/activities/ashvajyot/photo-05.jpg',
      '/activities/ashvajyot/photo-06.jpg',
      '/activities/ashvajyot/photo-07.jpg',
      '/activities/ashvajyot/photo-08.jpg',
      '/activities/ashvajyot/photo-09.jpg',
      '/activities/ashvajyot/photo-10.jpg',
    ],
  },
]

type DetailItem = EventType | ActivityItem

interface GalleryViewerState {
  images: string[]
  index: number
}

const THUMB_LIMIT = 8

export default function EventsPage() {
  const [highlightedEvents, setHighlightedEvents] = useState<EventType[]>([])
  const [mounted, setMounted] = useState(false)
  const [galleryViewer, setGalleryViewer] = useState<GalleryViewerState | null>(null)
  const [selectedEvent, setSelectedEvent] = useState<DetailItem | null>(null)

  const openGallery = (images: string[], index: number) => {
    setGalleryViewer({ images, index })
  }

  useEffect(() => {
    const loadEvents = async () => {
      const highlights = await DataStore.getEventHighlights()
      setHighlightedEvents(highlights)
      setMounted(true)
    }

    loadEvents()
  }, [])

  // Handle ESC/arrow keys to close or navigate the lightbox and modals
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (galleryViewer) {
          setGalleryViewer(null)
        } else if (selectedEvent) {
          setSelectedEvent(null)
        }
        return
      }

      if (!galleryViewer) return

      if (e.key === 'ArrowRight') {
        setGalleryViewer((prev) =>
          prev ? { ...prev, index: Math.min(prev.index + 1, prev.images.length - 1) } : prev
        )
      } else if (e.key === 'ArrowLeft') {
        setGalleryViewer((prev) => (prev ? { ...prev, index: Math.max(prev.index - 1, 0) } : prev))
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [galleryViewer, selectedEvent])

  if (!mounted) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-slate-600">Loading events...</p>
      </div>
    </div>
  )

  return (
    <>
      <Navigation />

      {/* Hero Section - Compact */}
      <section className="relative bg-gradient-to-br from-red-900 via-red-800 to-red-700 text-white py-10 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-pink-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-black leading-tight">
              Events
            </h1>
            <p className="text-sm text-white/80 max-w-xl">
              Explore student activities and relive memorable moments
            </p>
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section className="py-10 bg-gradient-to-b from-yellow-50 via-amber-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4">
          {/* Section Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">Activities</h2>
          </div>

          <div className="space-y-4">
            {ACTIVITIES.map((activity) => (
              <div
                key={activity.id}
                className="relative bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all border border-slate-200 hover:border-red-400"
              >
                <div className="grid md:grid-cols-4 gap-0">
                  {/* Media Side */}
                  <button
                    onClick={() => setSelectedEvent(activity)}
                    className="relative md:col-span-2 min-h-[14rem] h-full overflow-hidden bg-slate-900 cursor-pointer group"
                  >
                    <img
                      src={activity.image}
                      alt={activity.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />

                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                        <ImageIcon size={20} className="text-red-800" />
                      </div>
                    </div>
                  </button>

                  {/* Content Side */}
                  <div className="md:col-span-2 p-5 flex flex-col justify-between">
                    <div className="mb-3">
                      <h3 className="text-lg font-bold text-slate-900 mb-1">
                        {activity.title}
                      </h3>
                      <p className="text-slate-600 text-xs leading-relaxed line-clamp-2">
                        {activity.description}
                      </p>
                    </div>

                    <div className="space-y-1 mb-3 pb-3 border-b border-slate-200">
                      <div className="flex items-center gap-2 text-xs">
                        <Calendar size={13} className="text-red-700 flex-shrink-0" />
                        <span className="text-slate-700">{activity.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <MapPin size={13} className="text-red-700 flex-shrink-0" />
                        <span className="text-slate-700">{activity.location}</span>
                      </div>
                    </div>

                    {activity.gallery.length > 0 && (
                      <div>
                        <p className="text-xs font-bold text-slate-600 mb-2">Photos ({activity.gallery.length})</p>
                        <div className="grid grid-cols-4 gap-1">
                          {activity.gallery.slice(0, THUMB_LIMIT).map((img, idx) => {
                            const remaining = activity.gallery.length - THUMB_LIMIT
                            const isLastVisible = idx === THUMB_LIMIT - 1 && remaining > 0
                            return (
                              <button
                                key={idx}
                                onClick={() => openGallery(activity.gallery, idx)}
                                className="relative w-full aspect-square rounded overflow-hidden border border-slate-300 hover:border-red-500 transition-all hover:scale-110 group/thumb"
                              >
                                <img src={img} alt={`Gallery ${idx}`} loading="lazy" className="w-full h-full object-cover" />
                                {isLastVisible ? (
                                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-sm font-bold">
                                    +{remaining}
                                  </div>
                                ) : (
                                  <div className="absolute inset-0 bg-black/0 group-hover/thumb:bg-black/40 transition-colors"></div>
                                )}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Highlights Section */}
      <section className="py-10 bg-gradient-to-b from-amber-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4">
          {/* Section Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-red-900">Event Highlights</h2>
          </div>

          {highlightedEvents.length > 0 ? (
            <div className="space-y-4">
              {highlightedEvents.map((event) => (
                <div
                  key={event.id}
                  className="relative bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all border border-slate-200 hover:border-red-400"
                >
                  <div className="grid md:grid-cols-4 gap-0">
                    {/* Media Side */}
                    <button
                      onClick={() => setSelectedEvent(event)}
                      className="relative md:col-span-2 min-h-[14rem] h-full overflow-hidden bg-slate-900 cursor-pointer group"
                    >
                      {event.videoUrl ? (
                        <video
                          src={event.videoUrl}
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <img
                          src={event.image}
                          alt={event.title}
                          loading="lazy"
                          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                        />
                      )}

                      {/* Play Button Overlay */}
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                          <Play size={20} className="text-red-800 fill-red-800 ml-1" />
                        </div>
                      </div>
                    </button>

                    {/* Content Side */}
                    <div className="md:col-span-2 p-5 flex flex-col justify-between">
                      {/* Title & Description */}
                      <div className="mb-3">
                        <h3 className="text-lg font-bold text-slate-900 mb-1">
                          {event.title}
                        </h3>
                        <p className="text-slate-600 text-xs leading-relaxed line-clamp-2">
                          {event.description}
                        </p>
                      </div>

                      {/* Details */}
                      <div className="space-y-1 mb-3 pb-3 border-b border-slate-200">
                        <div className="flex items-center gap-2 text-xs">
                          <Calendar size={13} className="text-red-700 flex-shrink-0" />
                          <span className="text-slate-700">{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <MapPin size={13} className="text-red-700 flex-shrink-0" />
                          <span className="text-slate-700">{event.location}</span>
                        </div>
                      </div>

                      {/* Gallery Grid - All Images Visible */}
                      {event.gallery && event.gallery.length > 0 && (
                        <div>
                          <p className="text-xs font-bold text-slate-600 mb-2">Photos ({event.gallery.length})</p>
                          <div className="grid grid-cols-4 gap-1">
                            {event.gallery.slice(0, THUMB_LIMIT).map((img, idx) => {
                              const remaining = event.gallery!.length - THUMB_LIMIT
                              const isLastVisible = idx === THUMB_LIMIT - 1 && remaining > 0
                              return (
                                <button
                                  key={idx}
                                  onClick={() => openGallery(event.gallery!, idx)}
                                  className="relative w-full aspect-square rounded overflow-hidden border border-slate-300 hover:border-red-500 transition-all hover:scale-110 group/thumb"
                                >
                                  <img src={img} alt={`Gallery ${idx}`} loading="lazy" className="w-full h-full object-cover" />
                                  {isLastVisible ? (
                                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-sm font-bold">
                                      +{remaining}
                                    </div>
                                  ) : (
                                    <div className="absolute inset-0 bg-black/0 group-hover/thumb:bg-black/40 transition-colors"></div>
                                  )}
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Play className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="text-slate-600 text-sm">No highlights yet</p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-red-900 to-red-800 text-white py-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 text-center text-xs text-white/70">
          <p>&copy; 2026 SNDT Women's University. All rights reserved.</p>
        </div>
      </footer>

      {/* Event/Activity Details Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-sm overflow-y-auto">
          <div className="relative max-w-6xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl my-8">
            {/* Header Bar */}
            <div className="flex items-center justify-between p-5 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-slate-100">
              <button
                onClick={() => setSelectedEvent(null)}
                className="flex items-center gap-2 px-4 py-2.5 hover:bg-slate-200 rounded-lg transition text-sm font-semibold text-slate-900"
              >
                <ArrowLeft size={18} />
                Back
              </button>
              <h2 className="text-xl font-bold flex-1 text-center line-clamp-1 text-slate-900">{selectedEvent.title}</h2>
              <button
                onClick={() => setSelectedEvent(null)}
                className="p-2.5 hover:bg-slate-200 rounded-lg transition text-slate-900"
              >
                <X size={22} />
              </button>
            </div>

            {/* Main Content Grid */}
            <div className="grid md:grid-cols-3 gap-0">
              {/* Video/Image Panel - Larger */}
              <div className="md:col-span-2 bg-gradient-to-br from-slate-900 to-slate-950 flex items-center justify-center h-96 md:h-auto relative z-10">
                {'videoUrl' in selectedEvent && selectedEvent.videoUrl ? (
                  <video
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-full object-contain pointer-events-auto"
                  >
                    <source src={selectedEvent.videoUrl} type="video/mp4" />
                  </video>
                ) : (
                  <img
                    src={selectedEvent.image}
                    alt={selectedEvent.title}
                    className="w-full h-full object-contain"
                  />
                )}
              </div>

              {/* Info Panel */}
              <div className="md:col-span-1 p-6 overflow-y-auto max-h-[75vh] flex flex-col bg-slate-50">
                {/* Details Section */}
                {(selectedEvent.date || selectedEvent.location) && (
                  <div className="mb-6 pb-6 border-b border-slate-200">
                    <div className="space-y-3">
                      {selectedEvent.date && (
                        <div className="flex items-start gap-3">
                          <Calendar size={18} className="text-primary flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">Date</p>
                            <p className="text-slate-900 font-semibold">{selectedEvent.date}</p>
                          </div>
                        </div>
                      )}
                      {selectedEvent.location && (
                        <div className="flex items-start gap-3">
                          <MapPin size={18} className="text-primary flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">Location</p>
                            <p className="text-slate-900 font-semibold text-sm">{selectedEvent.location}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Description */}
                <div className="mb-6">
                  <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wide mb-2">About</h4>
                  <p className="text-slate-700 text-sm leading-relaxed">
                    {selectedEvent.fullDescription || selectedEvent.description}
                  </p>
                </div>

                {/* Gallery Section */}
                {selectedEvent.gallery && selectedEvent.gallery.length > 0 && (
                  <div className="relative z-20">
                    <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wide mb-3">Gallery ({selectedEvent.gallery.length})</h4>
                    <div className="grid grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-2">
                      {selectedEvent.gallery.map((img, idx) => (
                        <button
                          key={idx}
                          onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            openGallery(selectedEvent.gallery!, idx)
                            const videoElement = document.querySelector('video') as HTMLVideoElement
                            if (videoElement && !videoElement.paused) {
                              videoElement.pause()
                            }
                          }}
                          className="relative w-full aspect-square rounded-lg overflow-hidden border-2 border-slate-300 hover:border-primary hover:shadow-lg transition-all hover:scale-110 cursor-pointer group"
                          title="Click to view full image"
                        >
                          <img src={img} alt={`Gallery ${idx}`} loading="lazy" className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-300" />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                            <ImageIcon size={18} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Image Slideshow Viewer */}
      {galleryViewer && (
        <div
          className="fixed inset-0 bg-black/95 z-[110] flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setGalleryViewer(null)}
        >
          <div className="relative w-full max-w-5xl max-h-[90vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-bold text-lg flex-1">
                Photo {galleryViewer.index + 1} of {galleryViewer.images.length}
              </h3>
              <button
                onClick={() => setGalleryViewer(null)}
                className="p-2 bg-white/20 hover:bg-white/30 rounded-lg transition text-white"
              >
                <X size={24} />
              </button>
            </div>

            {/* Image Container */}
            <div className="relative flex-1 flex items-center justify-center bg-black/50 rounded-xl overflow-hidden">
              <img
                src={galleryViewer.images[galleryViewer.index]}
                alt={`Photo ${galleryViewer.index + 1}`}
                className="max-w-full max-h-full object-contain"
              />

              {galleryViewer.images.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setGalleryViewer((prev) =>
                        prev ? { ...prev, index: Math.max(prev.index - 1, 0) } : prev
                      )
                    }
                    disabled={galleryViewer.index === 0}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-white/20 hover:bg-white/30 disabled:opacity-30 disabled:cursor-not-allowed rounded-full transition text-white"
                  >
                    <ChevronLeft size={28} />
                  </button>
                  <button
                    onClick={() =>
                      setGalleryViewer((prev) =>
                        prev ? { ...prev, index: Math.min(prev.index + 1, prev.images.length - 1) } : prev
                      )
                    }
                    disabled={galleryViewer.index === galleryViewer.images.length - 1}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-white/20 hover:bg-white/30 disabled:opacity-30 disabled:cursor-not-allowed rounded-full transition text-white"
                  >
                    <ChevronRight size={28} />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            {galleryViewer.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto mt-4 pb-1 justify-center">
                {galleryViewer.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setGalleryViewer((prev) => (prev ? { ...prev, index: idx } : prev))}
                    className={`flex-shrink-0 w-14 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                      idx === galleryViewer.index
                        ? 'border-white scale-105'
                        : 'border-white/30 hover:border-white/60'
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx + 1}`} loading="lazy" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Close hint */}
            <div className="mt-3 text-center text-white/70 text-sm">
              Use {'\u2190'} {'\u2192'} to navigate · Press ESC or click outside to close
            </div>
          </div>
        </div>
      )}
    </>
  )
}
