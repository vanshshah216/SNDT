import { Navigation } from '@/components/navigation'
import { createClient } from '@/lib/supabase/server'
import type { TestimonialType } from '@/lib/dataStore'

const FALLBACK_TESTIMONIALS: TestimonialType[] = [
  {
    name: 'Anjali Desai',
    program: 'Bachelor of Arts',
    company: 'Content Strategist at Tech Corp',
    testimonial: 'My time at SNDT shaped me into an independent professional. The faculty and resources provided exceptional learning opportunities.'
  },
  {
    name: 'Priya Sharma',
    program: 'PhD in Computer Science',
    company: 'Senior Researcher at Microsoft',
    testimonial: 'SNDT has given me the confidence and knowledge to contribute to cutting-edge technology. The mentorship was truly transformative.'
  },
  {
    name: 'Neha Patel',
    program: 'MBA',
    company: 'Founder & CEO',
    testimonial: 'SNDT gave me the network and skills I needed to launch my startup. The supportive community was instrumental.'
  },
  {
    name: 'Dr. Sneha Gupta',
    program: 'Master of Science',
    company: 'Doctor & Social Activist',
    testimonial: 'The holistic education at SNDT instilled values of social responsibility and empathy alongside professional skills.'
  },
  {
    name: 'Kavya Reddy',
    program: 'Master of Science',
    company: 'Research Scientist at IIT',
    testimonial: 'The research opportunities here were invaluable. SNDT provides the perfect environment for intellectual growth and innovation.'
  },
  {
    name: 'Vidya Iyer',
    program: 'Bachelor of Commerce',
    company: 'Financial Analyst at Goldman Sachs',
    testimonial: 'SNDT equipped me with analytical and leadership skills that have been invaluable in my finance career.'
  },
]

async function getTestimonials(): Promise<TestimonialType[]> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('testimonials')
      .select('name, program, company, testimonial')
      .eq('approved', true)
      .order('sort_order', { ascending: true })

    if (error) return FALLBACK_TESTIMONIALS
    return data ?? []
  } catch {
    return FALLBACK_TESTIMONIALS
  }
}

export default async function AboutPage() {
  const testimonials = await getTestimonials()
  return (
    <>
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-primary text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">About SNDT</h1>
          <p className="text-xl text-gray-100">A legacy of empowering women through education since 1951</p>
        </div>
      </section>

      {/* History */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-primary">A Century of Excellence</h2>
              <p className="text-foreground mb-4 leading-relaxed">
               Inspired by the visionary ideals of Bharat Ratna Maharshi Dhondo Keshav Karve, the Shreemati Nathibai Damodar Thackersey (SNDT) Women's University was established in 1916 with the mission of empowering women through education. Guided by the belief that women's education is essential to the progress of society, the University has nurtured generations of women through knowledge, creativity and intellectual growth.
              </p>
              <p className="text-foreground mb-4 leading-relaxed">
               
The Gujarati Department (Undergraduate and Postgraduate) was established in 1951, while the Postgraduate Department became independent in 1984, with Shri Himmatlal Anjaria as its first Head. The Department has since been enriched by the contributions of distinguished scholars, poets, critics and academicians, including Ramnarayan Vishwanath Pathak, Sundarji Betai, Anasuyaben Trivedi and Dr. Suresh Dalal.
              </p>
              <p className="text-foreground mb-4 leading-relaxed">
               
Under their leadership, the Department developed a strong tradition of teaching, literary activities, publications and research. The establishment of the UGC-supported SAP-DRS research project in 1997 further strengthened its academic and research endeavours.
              </p>

              <p className="text-foreground mb-4 leading-relaxed">
               
Carrying forward this rich legacy, successive heads, including Dr. Nalini Madgaonkar, Dr. Nutan Jani, Dr. Satyadev Tripathi and Dr. Vibhutiben Patel, have contributed to its continued growth.
              </p>
              <p className="text-foreground mb-4 leading-relaxed">
               
Today, the Department remains committed to preserving Gujarati literary heritage, encouraging research and fostering intercultural literary exchange, carrying forward its legacy with renewed vision and dedication.
              </p>
            </div>
            <div className="bg-gradient-to-b from-secondary/20 to-transparent rounded-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl font-bold text-secondary mb-2">75+</div>
                <div className="text-xl text-primary font-semibold">Years of Legacy</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 text-primary">Our Journey Through Time</h2>
          
          {/* Timeline Container */}
          <div className="relative">
            {/* Vertical Line with Golden Glow */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-secondary to-secondary/80 timeline-glow" />
            
            {/* Timeline Items */}
            <div className="space-y-16">
              {/* Item 1 - Left */}
              <div className="flex items-center">
                <div className="w-1/2 pr-12 text-right">
                  <div className="animate-fade-in-left">
                    <h3 className="text-3xl font-bold text-primary mb-2">1951</h3>
                    <p className="text-lg text-primary font-semibold mb-2">Establishment of the Department</p>
                    <p className="text-foreground text-sm leading-relaxed">
                      The Gujarati Department's journey is a testament to its enduring commitment to the promotion of Gujarati language and literature, academic excellence, and research. Over the decades, the Department has witnessed significant milestones in its institutional growth, postgraduate education, research initiatives and scholarly achievements. The following timeline highlights the key milestones that have shaped its academic and literary legacy.
                    </p>
                  </div>
                </div>
                <div className="w-8 h-8 bg-secondary rounded-full border-4 border-white absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center shadow-lg timeline-glow">
                  <div className="w-3 h-3 bg-primary rounded-full" />
                </div>
                <div className="w-1/2" />
              </div>

              {/* Item 2 - Right */}
              <div className="flex items-center">
                <div className="w-1/2" />
                <div className="w-8 h-8 bg-secondary rounded-full border-4 border-white absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center shadow-lg timeline-glow">
                  <div className="w-3 h-3 bg-primary rounded-full" />
                </div>
                <div className="w-1/2 pl-12">
                  <div className="animate-fade-in-right">
                    <h3 className="text-3xl font-bold text-primary mb-2">1984</h3>
                    <p className="text-lg text-primary font-semibold mb-2">Independent Postgraduate Department</p>
                    <p className="text-foreground text-sm leading-relaxed">
                      The Postgraduate Gujarati Department became an independent department, marking a significant milestone in its academic development.
                    </p>
                  </div>
                </div>
              </div>

              {/* Item 3 - Left */}
              <div className="flex items-center">
                <div className="w-1/2 pr-12 text-right">
                  <div className="animate-fade-in-left">
                    <h3 className="text-3xl font-bold text-primary mb-2">1998-2018</h3>
                    <p className="text-lg text-primary font-semibold mb-2">SAP-DRS – UGC Research Project</p>
                    <p className="text-foreground text-sm leading-relaxed">
                      Feminism in Contemporary Prose and Its Relevance in the Modern Era was recognized as a SAP-DRS – UGC Research Project, highlighting the department's commitment to advancing research in Gujarati literature and its contemporary relevance.</p>

                      <p>- Phase I: 1998–2006</p>
<p>- Phase II: 2007–2012</p>
<p>- Phase III: 2013–2018</p>
                    
                  </div>
                </div>
                <div className="w-8 h-8 bg-secondary rounded-full border-4 border-white absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center shadow-lg timeline-glow">
                  <div className="w-3 h-3 bg-primary rounded-full" />
                </div>
                <div className="w-1/2" />
              </div>

              {/* Item 4 - Right */}
              <div className="flex items-center">
                <div className="w-1/2" />
                <div className="w-8 h-8 bg-secondary rounded-full border-4 border-white absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center shadow-lg timeline-glow">
                  <div className="w-3 h-3 bg-primary rounded-full" />
                </div>
                <div className="w-1/2 pl-12">
                  <div className="animate-fade-in-right">
                    <h3 className="text-3xl font-bold text-primary mb-2">2024–2025</h3>
                    <p className="text-lg text-primary font-semibold mb-2">Recognition and Achievement</p>
                    <p className="text-foreground text-sm leading-relaxed">
                      <span className="font-semibold">Jeevan Gaurav Puraskar</span>
                      {" "}
                      The Maharashtra Rajya Gujarati Sahitya Akademi conferred the Jeevan Gaurav Puraskar for 2024–2025, marking a significant recognition of literary contribution.
                    </p>
                  </div>
                </div>
              </div>


            </div>
          </div>
        </div>
             
      </section>

      {/* Testimonials Section - Dual Row Infinite Scroll */}
      <section className="py-20 bg-muted overflow-hidden">
        <div className="max-w-full px-4 mb-12">
          <h2 className="text-4xl font-bold text-center text-primary max-w-6xl mx-auto">Student Testimonials</h2>
        </div>

        {/* Row 1 - Scroll Left to Right (loop back) */}
        <div className="mb-12 relative">
          <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-muted to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-muted to-transparent z-10 pointer-events-none" />
          <div className="flex gap-6 animate-scroll-left-infinite">
            {[...testimonials, ...testimonials].map((item, index) => (
              <div
                key={`row1-${index}`}
                className="flex-shrink-0 w-full md:w-96 bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition"
              >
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
                <p className="text-foreground text-sm leading-relaxed italic">&quot;{item.testimonial}&quot;</p>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 - Scroll Right to Left (loop back) */}
        <div className="relative">
          <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-muted to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-muted to-transparent z-10 pointer-events-none" />
          <div className="flex gap-6 animate-scroll-right-infinite">
            {[...testimonials, ...testimonials].map((item, index) => (
              <div
                key={`row2-${index}`}
                className="flex-shrink-0 w-full md:w-96 bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition"
              >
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
                <p className="text-foreground text-sm leading-relaxed italic">&quot;{item.testimonial}&quot;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-12">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-white/80">
          <p>&copy; 2026 SNDT Women's University. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}
