/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";


export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-semibold text-[#5C7A00]">Welcome to Ilahia</span>
              <h2 className="font-serif text-3xl lg:text-4xl text-[#1e3a5f] mt-3 mb-6">A Legacy of Excellence on the Hilltop</h2>
              <p className="text-stone-600 leading-relaxed mb-6">Ilahia College of Arts and Science was started under the auspices of Ilahia Trust in June 1995 and it completed 31 years of excellence in June 2026. The College is situated on a beautiful green hillock providing a panoramic view on Muvattupuzha - Perumbavoor route.</p>
              <p className="text-stone-600 leading-relaxed mb-8">The campus renders a calm and conducive atmosphere for dynamic study and academic activities. Affiliated to MG University and AICTE approved, we are committed to quality education and holistic development.</p>
              <Link href="/about" className="inline-flex items-center text-sm font-semibold text-[#1e3a5f] hover:text-[#5C7A00] transition-colors">
                Discover our journey
                <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-stone-50 p-6 rounded-xl border border-stone-100">
                <div className="text-3xl font-serif text-[#1e3a5f] mb-2">31+</div>
                <div className="text-sm text-stone-600">Years of Excellence</div>
              </div>
              <div className="bg-stone-50 p-6 rounded-xl border border-stone-100">
                <div className="text-3xl font-serif text-[#1e3a5f] mb-2">18+</div>
                <div className="text-sm text-stone-600">UG & PG Programs</div>
              </div>
              <div className="bg-stone-50 p-6 rounded-xl border border-stone-100">
                <div className="text-3xl font-serif text-[#1e3a5f] mb-2">NAAC</div>
                <div className="text-sm text-stone-600">Accredited with B Grade</div>
              </div>
              <div className="bg-stone-50 p-6 rounded-xl border border-stone-100">
                <div className="text-3xl font-serif text-[#1e3a5f] mb-2">MG</div>
                <div className="text-sm text-stone-600">University Affiliated</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#1e3a5f] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center space-y-2">
            <div className="font-serif text-4xl text-[#5C7A00]">120+</div>
            <div className="text-xs uppercase tracking-widest text-white/60">Top Companies</div>
          </div>
          <div className="text-center space-y-2">
            <div className="font-serif text-4xl text-[#5C7A00]">1200+</div>
            <div className="text-xs uppercase tracking-widest text-white/60">Placements</div>
          </div>
          <div className="text-center space-y-2">
            <div className="font-serif text-4xl text-[#5C7A00]">₹6 LPA</div>
            <div className="text-xs uppercase tracking-widest text-white/60">Average Package</div>
          </div>
          <div className="text-center space-y-2">
            <div className="font-serif text-4xl text-[#5C7A00]">7 LPA</div>
            <div className="text-xs uppercase tracking-widest text-white/60">Highest Package</div>
          </div>
        </div>
      </section>
      <section className="py-24 bg-stone-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <span className="text-sm font-semibold text-[#5C7A00]">Academics at Ilahia</span>
            <h2 className="font-serif text-3xl lg:text-4xl text-[#1e3a5f] mt-3 mb-4">Industry-Ready Programmes</h2>
            <p className="text-stone-600 max-w-2xl leading-relaxed">Industry-relevant course content and skill-based learning methods form the crux of our programme offerings. We extensively engage industry professionals to empower our faculty and students.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group bg-white p-8 rounded-2xl border border-stone-200 transition-all hover:-translate-y-1 hover:shadow-lg">
              <h3 className="font-serif text-xl text-[#1e3a5f] mb-3">Computer Science</h3>
              <p className="text-sm text-stone-600 leading-relaxed mb-6">BCA, BSc Cyber Forensic, MSc Computer Science with cutting-edge labs and coding culture.</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-stone-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF00]" />
                  BCA (Hons)
                </li>
                <li className="flex items-center gap-2 text-sm text-stone-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF00]" />
                  BSc Cyber Forensic
                </li>
                <li className="flex items-center gap-2 text-sm text-stone-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF00]" />
                  MSc CS
                </li>
              </ul>
            </div>
            <div className="group bg-white p-8 rounded-2xl border border-stone-200 transition-all hover:-translate-y-1 hover:shadow-lg">
              <h3 className="font-serif text-xl text-[#1e3a5f] mb-3">Commerce & Management</h3>
              <p className="text-sm text-stone-600 leading-relaxed mb-6">B.Com, M.Com and BBA programmes designed for finance, taxation and business leadership.</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-stone-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF00]" />
                  B.Com (Hons)
                </li>
                <li className="flex items-center gap-2 text-sm text-stone-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF00]" />
                  BBA (Hons)
                </li>
                <li className="flex items-center gap-2 text-sm text-stone-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF00]" />
                  M.Com
                </li>
              </ul>
            </div>
            <div className="group bg-white p-8 rounded-2xl border border-stone-200 transition-all hover:-translate-y-1 hover:shadow-lg">
              <h3 className="font-serif text-xl text-[#1e3a5f] mb-3">Arts & Humanities</h3>
              <p className="text-sm text-stone-600 leading-relaxed mb-6">BA and MA programmes in English, Economics and Social Work fostering critical thinking.</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-stone-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF00]" />
                  BA English
                </li>
                <li className="flex items-center gap-2 text-sm text-stone-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF00]" />
                  BA Economics
                </li>
                <li className="flex items-center gap-2 text-sm text-stone-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF00]" />
                  MA English
                </li>
              </ul>
            </div>
            <div className="group bg-white p-8 rounded-2xl border border-stone-200 transition-all hover:-translate-y-1 hover:shadow-lg">
              <h3 className="font-serif text-xl text-[#1e3a5f] mb-3">Psychology</h3>
              <p className="text-sm text-stone-600 leading-relaxed mb-6">BSc and MSc Psychology with practical training, internships and a counselling centre.</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-stone-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF00]" />
                  BSc Psychology
                </li>
                <li className="flex items-center gap-2 text-sm text-stone-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF00]" />
                  MSc Psychology
                </li>
              </ul>
            </div>
            <div className="group bg-white p-8 rounded-2xl border border-stone-200 transition-all hover:-translate-y-1 hover:shadow-lg">
              <h3 className="font-serif text-xl text-[#1e3a5f] mb-3">Library & Information Science</h3>
              <p className="text-sm text-stone-600 leading-relaxed mb-6">B.Lib.I.Sc programme preparing information professionals for modern libraries.</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-stone-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF00]" />
                  B.Lib.I.Sc
                </li>
              </ul>
            </div>
            <div className="group bg-white p-8 rounded-2xl border border-stone-200 transition-all hover:-translate-y-1 hover:shadow-lg">
              <h3 className="font-serif text-xl text-[#1e3a5f] mb-3">Social Work</h3>
              <p className="text-sm text-stone-600 leading-relaxed mb-6">Master of Social Work programme committed to community development and social change.</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-stone-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF00]" />
                  MSW
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 text-center">
            <Link href="/academics" className="inline-flex items-center justify-center rounded-full bg-[#1e3a5f] px-8 py-3 text-sm font-semibold text-white hover:bg-[#1e3a5f]/90 transition-colors">View All Programmes</Link>
          </div>
        </div>
      </section>
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-12">
            <div>
              <span className="text-sm font-semibold text-[#5C7A00]">Student Experience</span>
              <h2 className="font-serif text-3xl lg:text-4xl text-[#1e3a5f] mt-3">Campus Life</h2>
            </div>
            <p className="max-w-md text-stone-600 leading-relaxed">Buzzing with lively and vibrant activities, Ilahia College is always a fun-filled and happy campus. From music and dance to sports and clubs, the vibe is always happy and upbeat.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="group relative overflow-hidden rounded-xl aspect-square">
              <img src="https://icas.ac.in/uploads/downloads/coverimages/library_cover.png" alt="Students in the college library" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/80 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white font-medium">Library</div>
            </div>
            <div className="group relative overflow-hidden rounded-xl aspect-square">
              <img src="https://icas.ac.in/uploads/downloads/assets/facilities/Computerlab.jpeg" alt="Students in computer lab" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/80 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white font-medium">Hi-Tech Lab</div>
            </div>
            <div className="group relative overflow-hidden rounded-xl aspect-square">
              <img src="https://icas.ac.in/uploads/downloads/111.png" alt="Students playing basketball" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/80 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white font-medium">Sports</div>
            </div>
            <div className="group relative overflow-hidden rounded-xl aspect-square">
              <img src="https://icas.ac.in/uploads/downloads/333.png" alt="Cultural dance performance" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/80 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white font-medium">Arts & Culture</div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-24 bg-stone-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-semibold text-[#5C7A00]">Infrastructure</span>
              <h2 className="font-serif text-3xl lg:text-4xl text-[#1e3a5f] mt-3 mb-6">Outstanding Facilities</h2>
              <p className="text-stone-600 leading-relaxed mb-8">At Ilahia College, we go to great lengths to make sure we provide the best infrastructure and facilities for our students. With the right ambience, we bring out the best potential hidden inside every student.</p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 bg-white p-4 rounded-lg border border-stone-200">
                  <span className="h-2 w-2 rounded-full bg-[#B6FF00]" />
                  <span className="text-sm font-medium text-stone-700">Hi-Tech Computer Lab</span>
                </div>
                <div className="flex items-center gap-3 bg-white p-4 rounded-lg border border-stone-200">
                  <span className="h-2 w-2 rounded-full bg-[#B6FF00]" />
                  <span className="text-sm font-medium text-stone-700">Central Library</span>
                </div>
                <div className="flex items-center gap-3 bg-white p-4 rounded-lg border border-stone-200">
                  <span className="h-2 w-2 rounded-full bg-[#B6FF00]" />
                  <span className="text-sm font-medium text-stone-700">Sports Grounds</span>
                </div>
                <div className="flex items-center gap-3 bg-white p-4 rounded-lg border border-stone-200">
                  <span className="h-2 w-2 rounded-full bg-[#B6FF00]" />
                  <span className="text-sm font-medium text-stone-700">Seminar Halls</span>
                </div>
                <div className="flex items-center gap-3 bg-white p-4 rounded-lg border border-stone-200">
                  <span className="h-2 w-2 rounded-full bg-[#B6FF00]" />
                  <span className="text-sm font-medium text-stone-700">Cafeteria</span>
                </div>
                <div className="flex items-center gap-3 bg-white p-4 rounded-lg border border-stone-200">
                  <span className="h-2 w-2 rounded-full bg-[#B6FF00]" />
                  <span className="text-sm font-medium text-stone-700">Transportation</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img src="https://icas.ac.in/uploads/downloads/assets/facilities/Computerlab.jpeg" alt="Modern computer lab at Ilahia College" className="rounded-2xl shadow-xl" loading="lazy" />
            </div>
          </div>
        </div>
      </section>
      <section className="py-24 bg-[#1e3a5f]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl lg:text-5xl text-white mb-6">Come Join Us To Experience Learning At Its Best</h2>
          <p className="text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">Take the first step towards a bright career. Explore our programmes, visit our campus, and become part of the Ilahia family.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-[#B6FF00] px-8 py-3 text-sm font-semibold text-[#1e3a5f] hover:bg-[#B6FF00]/90 transition-colors">Apply Now</Link>
            <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-sm font-semibold text-[#1e3a5f] hover:bg-stone-100 transition-colors">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
