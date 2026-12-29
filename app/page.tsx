'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import AnimatedHero from '@/components/animated-hero'

export default function HomePage() {
  return (
    <>
      <Navigation />
      
      {/* Animated Hero Section */}
      <AnimatedHero />

      {/* Department Video */}
      <section className="bg-primary py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-2">Know Our Gujarati Department</h2>
          <p className="text-white/80 mb-8">
            A glimpse into the opportunities and journey of our MA program
          </p>
          <video
            controls
            playsInline
            preload="metadata"
            poster="/videos/gujarati-department-overview-poster.jpg"
            className="w-full rounded-xl shadow-2xl"
          >
            <source src="/videos/gujarati-department-overview.mp4" type="video/mp4" />
          </video>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-muted py-20 relative">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10" />
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12">
          <div className="p-8 rounded-xl bg-white border-l-4 border-secondary shadow-md">
            <div className="text-secondary text-sm font-bold uppercase mb-2 tracking-wider">✦ Mission</div>
            <h2 className="text-3xl font-bold mb-4 text-primary">Our Mission</h2>
            <p className="text-foreground leading-relaxed">
              The Department of Gujarati is committed to promoting women's empowerment through entrepreneurial awareness, economic independence and self-reliance; nurturing their inherent creative, artistic and vocational skills; encouraging interdisciplinary learning and research; advancing the in-depth and critical study of Gujarati language and literature; and fostering the intellectual, social, creative and professional development of women through quality education.
            </p>
          </div>
          <div className="p-8 rounded-xl bg-white border-l-4 border-secondary shadow-md">
            <div className="text-secondary text-sm font-bold uppercase mb-2 tracking-wider">✦ Vision</div>
            <h2 className="text-3xl font-bold mb-4 text-primary">Our Vision</h2>
            <p className="text-foreground leading-relaxed">
              While maintaining the department’s repute for its teaching, research, and other curricular
activities, our vision is to develop social and critical awareness for Language and Literature.
Our focus is to achieve academic excellence and recognition in educational research and
thereby attracting the maximum number of students while ensuring their growth
simultaneously.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose SNDT Section */}
      <section className="bg-background py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-3">Why Choose SNDT?</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Discover what makes us the preferred choice for women's education
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Card 1: World-Class Library */}
            <div className="bg-card rounded-xl p-8 border border-border hover:border-secondary/50 hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-5 font-bold text-primary text-lg">
                1
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Flourishing Library</h3>
              <p className="text-foreground/80 leading-relaxed">
                The Department boasts a well-stocked library with a diverse collection of books in Gujarati, Hindi, Marathi and English, providing students and researchers with valuable resources for academic study, literary exploration and research. The collection also includes certain rare and inaccessible dictionaries and books, adding to the library's academic and literary significance.
              </p>
            </div>

            {/* Card 2: Distinguished Faculty */}
            <div className="bg-card rounded-xl p-8 border border-border hover:border-secondary/50 hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-5 font-bold text-primary text-lg">
                2
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Distinguished Faculty</h3>
              <p className="text-foreground/80 leading-relaxed">
                The Department boasts distinguished scholars, poets, critics and academicians whose contributions to Gujarati language and literature have enriched its academic legacy. Through dedicated teaching, research, publications and literary activities, they inspire students and uphold the Department’s commitment to literary excellence and intellectual growth.
              </p>
            </div>

            {/* Card 3: Vibrant Campus Life */}
            <div className="bg-card rounded-xl p-8 border border-border hover:border-secondary/50 hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-5 font-bold text-primary text-lg">
                3
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Vibrant Departmental Life</h3>
              <p className="text-foreground/80 leading-relaxed">
                The Gujarati Department fosters a vibrant academic and cultural environment through seminars, conferences, workshops, literary discussions and student activities. Publications, research initiatives and interactions with eminent scholars promote intellectual growth, creative expression and meaningful engagement with Gujarati literature and diverse literary traditions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-12">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-4">SNDT University</h3>
            <p className="text-white/80 text-sm">
              Empowering women through education since 1951
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li><Link href="/about" className="hover:text-gold transition">About</Link></li>
              <li><Link href="/faculty" className="hover:text-gold transition">Faculty</Link></li>
              <li><Link href="/syllabus" className="hover:text-gold transition">Academics</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <p className="text-sm text-white/80">
              SNDT Women's University<br />
              Pune - 411001<br />
              Maharashtra, India
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <p className="text-sm text-white/80">
              Facebook | Twitter | LinkedIn | Instagram
            </p>
          </div>
        </div>
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-white/80">
            <p>&copy; 2024 SNDT Women's University. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <Link href="/privacy" className="hover:text-gold transition">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-gold transition">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

