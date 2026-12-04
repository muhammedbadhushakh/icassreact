/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Ilahia College history, vision, mission, milestones and leadership. Established in 1995 under Ilahia Trust in Muvattupuzha, Kerala.",
  openGraph: { title: "About Us — Ilahia College of Arts & Science", description: "Learn about Ilahia College history, vision, mission, milestones and leadership. Established in 1995 under Ilahia Trust in Muvattupuzha, Kerala." },
};

export default function Page() {
  return (
    <>
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src="/assets/images/icas-campus.jpg" alt="Ilahia College campus" className="h-full w-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-[#1e3a5f]/85" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl lg:text-5xl text-white mb-4">About Ilahia College</h1>
          <p className="text-white/80 max-w-2xl mx-auto leading-relaxed">A journey of excellence in higher education since 1995, shaping minds and building futures in the heart of Kerala.</p>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#5C7A00]">Our Journey</span>
              <h2 className="font-serif text-3xl lg:text-4xl text-[#1e3a5f] mt-3 mb-6">History</h2>
              <p className="text-stone-600 leading-relaxed mb-4">Ilahia Trust was designed and materialized by a group of eminent personalities hailing from various socio-economic, cultural, political, and business backgrounds in and around Muvattupuzha. It started functioning in 1992.</p>
              <p className="text-stone-600 leading-relaxed mb-4">The establishment of a lower primary school in 1992 was the beginning of its phenomenal growth. The starting of Ilahia Public School in the same year was another milestone. The establishment of Ilahia College of Arts and Science in 1995 asserted its dedication to professional education.</p>
              <p className="text-stone-600 leading-relaxed">Today, Ilahia College of Arts and Science is a fast-growing institution offering 9 graduate and 9 postgraduate professional courses, affiliated with Mahatma Gandhi University and included under U/S 2(f) of the UGC Act.</p>
            </div>
            <div className="bg-stone-50 p-8 rounded-2xl border border-stone-200">
              <img src="/assets/images/icas-campus.jpg" alt="Campus building" className="rounded-xl mb-6" loading="lazy" />
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-white rounded-lg">
                  <div className="text-2xl font-serif text-[#1e3a5f]">1995</div>
                  <div className="text-xs text-stone-500 uppercase tracking-wider">Established</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg">
                  <div className="text-2xl font-serif text-[#1e3a5f]">NAAC</div>
                  <div className="text-xs text-stone-500 uppercase tracking-wider">B Grade</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "32px", marginTop: "32px", flexWrap: "wrap" }}>
          <img src="https://icas.ac.in/uploads/downloads/assets/mgu.png" alt="Mahatma Gandhi University logo" style={{ height: "56px", width: "auto", objectFit: "contain" }} loading="lazy" />
          <img src="https://icas.ac.in/uploads/downloads/assets/aicte.png" alt="AICTE logo" style={{ height: "56px", width: "auto", objectFit: "contain" }} loading="lazy" />
        </div>
      </section>
      <section className="py-20 bg-stone-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-stone-200">
              <div className="h-10 w-10 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center mb-6">
                <svg className="h-5 w-5 text-[#1e3a5f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl text-[#1e3a5f] mb-3">Vision</h3>
              <p className="text-stone-600 leading-relaxed">To foster the best quality education among students of this institution on par with the vision statement of NAAC.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-stone-200">
              <div className="h-10 w-10 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center mb-6">
                <svg className="h-5 w-5 text-[#1e3a5f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl text-[#1e3a5f] mb-3">Mission</h3>
              <p className="text-stone-600 leading-relaxed">To impart quality education to meet the needs and challenges of the global environment. To groom students with soft skills and effective communication, enhancing future employability.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-stone-200">
              <div className="h-10 w-10 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center mb-6">
                <svg className="h-5 w-5 text-[#1e3a5f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl text-[#1e3a5f] mb-3">Core Values</h3>
              <p className="text-stone-600 leading-relaxed">Discipline, Academic Progress, National Important Activities, Quest for Excellence, Accountability, and Diversity.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#5C7A00]">Timeline</span>
            <h2 className="font-serif text-3xl lg:text-4xl text-[#1e3a5f] mt-3">Milestones</h2>
          </div>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-[#1e3a5f]/20" />
            <div className="space-y-12">
              <div className="relative flex flex-col md:flex-row gap-8 md:flex-row-reverse">
                <div className="flex-1 md:text-right pl-12 md:pl-0 md:pr-12">
                  <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 inline-block text-left">
                    <div className="text-[#5C7A00] font-serif text-2xl mb-1">2024</div>
                    <h4 className="font-medium text-stone-900 mb-1">FYUGP Migration</h4>
                    <p className="text-sm text-stone-600">All Undergraduate Courses Migrated to FYUGP</p>
                  </div>
                </div>
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 h-4 w-4 rounded-full bg-[#1e3a5f] border-4 border-white shadow" />
                <div className="flex-1 md:pl-12 hidden md:block" />
              </div>
              <div className="relative flex flex-col md:flex-row gap-8 ">
                <div className="flex-1 md:text-right pl-12 md:pl-0 md:pr-12">
                  <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 inline-block text-left">
                    <div className="text-[#5C7A00] font-serif text-2xl mb-1">2024</div>
                    <h4 className="font-medium text-stone-900 mb-1">AICTE Approval</h4>
                    <p className="text-sm text-stone-600">BCA and BBA courses approved by AICTE</p>
                  </div>
                </div>
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 h-4 w-4 rounded-full bg-[#1e3a5f] border-4 border-white shadow" />
                <div className="flex-1 md:pl-12 hidden md:block" />
              </div>
              <div className="relative flex flex-col md:flex-row gap-8 md:flex-row-reverse">
                <div className="flex-1 md:text-right pl-12 md:pl-0 md:pr-12">
                  <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 inline-block text-left">
                    <div className="text-[#5C7A00] font-serif text-2xl mb-1">2023</div>
                    <h4 className="font-medium text-stone-900 mb-1">New Course</h4>
                    <p className="text-sm text-stone-600">Started BSc Cyber Forensic</p>
                  </div>
                </div>
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 h-4 w-4 rounded-full bg-[#1e3a5f] border-4 border-white shadow" />
                <div className="flex-1 md:pl-12 hidden md:block" />
              </div>
              <div className="relative flex flex-col md:flex-row gap-8 ">
                <div className="flex-1 md:text-right pl-12 md:pl-0 md:pr-12">
                  <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 inline-block text-left">
                    <div className="text-[#5C7A00] font-serif text-2xl mb-1">2021</div>
                    <h4 className="font-medium text-stone-900 mb-1">New Courses</h4>
                    <p className="text-sm text-stone-600">Started MSc Physics and MSc Psychology</p>
                  </div>
                </div>
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 h-4 w-4 rounded-full bg-[#1e3a5f] border-4 border-white shadow" />
                <div className="flex-1 md:pl-12 hidden md:block" />
              </div>
              <div className="relative flex flex-col md:flex-row gap-8 md:flex-row-reverse">
                <div className="flex-1 md:text-right pl-12 md:pl-0 md:pr-12">
                  <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 inline-block text-left">
                    <div className="text-[#5C7A00] font-serif text-2xl mb-1">2020</div>
                    <h4 className="font-medium text-stone-900 mb-1">New Course</h4>
                    <p className="text-sm text-stone-600">Started BSc Psychology</p>
                  </div>
                </div>
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 h-4 w-4 rounded-full bg-[#1e3a5f] border-4 border-white shadow" />
                <div className="flex-1 md:pl-12 hidden md:block" />
              </div>
              <div className="relative flex flex-col md:flex-row gap-8 ">
                <div className="flex-1 md:text-right pl-12 md:pl-0 md:pr-12">
                  <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 inline-block text-left">
                    <div className="text-[#5C7A00] font-serif text-2xl mb-1">2015</div>
                    <h4 className="font-medium text-stone-900 mb-1">NAAC Accreditation</h4>
                    <p className="text-sm text-stone-600">Accredited by NAAC with B Grade in first cycle</p>
                  </div>
                </div>
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 h-4 w-4 rounded-full bg-[#1e3a5f] border-4 border-white shadow" />
                <div className="flex-1 md:pl-12 hidden md:block" />
              </div>
              <div className="relative flex flex-col md:flex-row gap-8 md:flex-row-reverse">
                <div className="flex-1 md:text-right pl-12 md:pl-0 md:pr-12">
                  <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 inline-block text-left">
                    <div className="text-[#5C7A00] font-serif text-2xl mb-1">2014</div>
                    <h4 className="font-medium text-stone-900 mb-1">ISO Certification</h4>
                    <p className="text-sm text-stone-600">ISO 9001 Certified</p>
                  </div>
                </div>
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 h-4 w-4 rounded-full bg-[#1e3a5f] border-4 border-white shadow" />
                <div className="flex-1 md:pl-12 hidden md:block" />
              </div>
              <div className="relative flex flex-col md:flex-row gap-8 ">
                <div className="flex-1 md:text-right pl-12 md:pl-0 md:pr-12">
                  <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 inline-block text-left">
                    <div className="text-[#5C7A00] font-serif text-2xl mb-1">2012</div>
                    <h4 className="font-medium text-stone-900 mb-1">M.Com Started</h4>
                    <p className="text-sm text-stone-600">M.Com programme commenced</p>
                  </div>
                </div>
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 h-4 w-4 rounded-full bg-[#1e3a5f] border-4 border-white shadow" />
                <div className="flex-1 md:pl-12 hidden md:block" />
              </div>
              <div className="relative flex flex-col md:flex-row gap-8 md:flex-row-reverse">
                <div className="flex-1 md:text-right pl-12 md:pl-0 md:pr-12">
                  <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 inline-block text-left">
                    <div className="text-[#5C7A00] font-serif text-2xl mb-1">2012</div>
                    <h4 className="font-medium text-stone-900 mb-1">Minority Institution Status</h4>
                    <p className="text-sm text-stone-600">Declared a Minority Educational Institution by NCMEI</p>
                  </div>
                </div>
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 h-4 w-4 rounded-full bg-[#1e3a5f] border-4 border-white shadow" />
                <div className="flex-1 md:pl-12 hidden md:block" />
              </div>
              <div className="relative flex flex-col md:flex-row gap-8 md:flex-row-reverse">
                <div className="flex-1 md:text-right pl-12 md:pl-0 md:pr-12">
                  <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 inline-block text-left">
                    <div className="text-[#5C7A00] font-serif text-2xl mb-1">2005</div>
                    <h4 className="font-medium text-stone-900 mb-1">MA English</h4>
                    <p className="text-sm text-stone-600">MA English programme started</p>
                  </div>
                </div>
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 h-4 w-4 rounded-full bg-[#1e3a5f] border-4 border-white shadow" />
                <div className="flex-1 md:pl-12 hidden md:block" />
              </div>
              <div className="relative flex flex-col md:flex-row gap-8 ">
                <div className="flex-1 md:text-right pl-12 md:pl-0 md:pr-12">
                  <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 inline-block text-left">
                    <div className="text-[#5C7A00] font-serif text-2xl mb-1">2004</div>
                    <h4 className="font-medium text-stone-900 mb-1">UGC Listing</h4>
                    <p className="text-sm text-stone-600">Listed U/S 2(F) of the UGC Act</p>
                  </div>
                </div>
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 h-4 w-4 rounded-full bg-[#1e3a5f] border-4 border-white shadow" />
                <div className="flex-1 md:pl-12 hidden md:block" />
              </div>
              <div className="relative flex flex-col md:flex-row gap-8 md:flex-row-reverse">
                <div className="flex-1 md:text-right pl-12 md:pl-0 md:pr-12">
                  <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 inline-block text-left">
                    <div className="text-[#5C7A00] font-serif text-2xl mb-1">2002</div>
                    <h4 className="font-medium text-stone-900 mb-1">Postgraduate Expansion</h4>
                    <p className="text-sm text-stone-600">Postgraduation in Computer Science & Electronics started</p>
                  </div>
                </div>
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 h-4 w-4 rounded-full bg-[#1e3a5f] border-4 border-white shadow" />
                <div className="flex-1 md:pl-12 hidden md:block" />
              </div>
              <div className="relative flex flex-col md:flex-row gap-8 ">
                <div className="flex-1 md:text-right pl-12 md:pl-0 md:pr-12">
                  <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 inline-block text-left">
                    <div className="text-[#5C7A00] font-serif text-2xl mb-1">1999</div>
                    <h4 className="font-medium text-stone-900 mb-1">B.Com Started</h4>
                    <p className="text-sm text-stone-600">B.Com Model I Course started</p>
                  </div>
                </div>
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 h-4 w-4 rounded-full bg-[#1e3a5f] border-4 border-white shadow" />
                <div className="flex-1 md:pl-12 hidden md:block" />
              </div>
              <div className="relative flex flex-col md:flex-row gap-8 ">
                <div className="flex-1 md:text-right pl-12 md:pl-0 md:pr-12">
                  <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 inline-block text-left">
                    <div className="text-[#5C7A00] font-serif text-2xl mb-1">1995</div>
                    <h4 className="font-medium text-stone-900 mb-1">College Founded</h4>
                    <p className="text-sm text-stone-600">College starts functioning with BBA, BCA, BSc Electronics</p>
                  </div>
                </div>
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 h-4 w-4 rounded-full bg-[#1e3a5f] border-4 border-white shadow" />
                <div className="flex-1 md:pl-12 hidden md:block" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-stone-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#5C7A00]">Administration</span>
            <h2 className="font-serif text-3xl lg:text-4xl text-[#1e3a5f] mt-3">Our Inspiring Visionary Leaders</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-stone-200">
              <div className="h-16 w-16 bg-[#1e3a5f] rounded-full flex items-center justify-center text-white font-serif text-2xl mb-6">D</div>
              <h3 className="font-serif text-xl text-[#1e3a5f] mb-1">Dr. Jaison P Jacob</h3>
              <div className="text-sm text-[#5C7A00] font-medium uppercase tracking-wider mb-4">Principal</div>
              <p className="text-stone-600 text-sm leading-relaxed italic">"It is my pleasure to welcome you all to Ilahia College of Arts and Science, Muvattupuzha. Our college is filled with enthusiastic students eager to learn, supportive parents, and a dedicated staff committed to providing quality education."</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-stone-200">
              <div className="h-16 w-16 bg-[#1e3a5f] rounded-full flex items-center justify-center text-white font-serif text-2xl mb-6">C</div>
              <h3 className="font-serif text-xl text-[#1e3a5f] mb-1">C P Muhammed</h3>
              <div className="text-sm text-[#5C7A00] font-medium uppercase tracking-wider mb-4">Manager</div>
              <p className="text-stone-600 text-sm leading-relaxed italic">"It is with great pleasure that I welcome you to the academic year. The new academic year has started with a difference, and we look forward to another year of growth and learning."</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-stone-200">
              <div className="h-16 w-16 bg-[#1e3a5f] rounded-full flex items-center justify-center text-white font-serif text-2xl mb-6">P</div>
              <h3 className="font-serif text-xl text-[#1e3a5f] mb-1">P A Muhammed Aslam</h3>
              <div className="text-sm text-[#5C7A00] font-medium uppercase tracking-wider mb-4">Chairman</div>
              <p className="text-stone-600 text-sm leading-relaxed italic">"The Chairman of our institution has always been a source of inspiration. No institution can produce good students through grand buildings; it is the devotion of teachers, discipline, and participation of parents and students that bring laurels."</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-stone-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#5C7A00]">Office</span>
            <h2 className="font-serif text-3xl lg:text-4xl text-[#1e3a5f] mt-3">Administration & Non-Teaching Staff</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#1e3a5f] text-white font-serif text-lg">A</div>
              <h4 className="font-medium text-stone-900">Mr. Anwar Muhammed</h4>
              <p className="text-xs text-stone-500 mt-1">Administrative Officer</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#1e3a5f] text-white font-serif text-lg">Z</div>
              <h4 className="font-medium text-stone-900">Ms. Zeenath P.K</h4>
              <p className="text-xs text-stone-500 mt-1">Head Cashier</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#1e3a5f] text-white font-serif text-lg">S</div>
              <h4 className="font-medium text-stone-900">Ms. Sabana Mol K B</h4>
              <p className="text-xs text-stone-500 mt-1">Sr. Assistant</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#1e3a5f] text-white font-serif text-lg">M</div>
              <h4 className="font-medium text-stone-900">Ms. Mumthas T.M</h4>
              <p className="text-xs text-stone-500 mt-1">Head Accountant</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#1e3a5f] text-white font-serif text-lg">S</div>
              <h4 className="font-medium text-stone-900">Ms. Simiya C M</h4>
              <p className="text-xs text-stone-500 mt-1">Junior Assistant</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#1e3a5f] text-white font-serif text-lg">P</div>
              <h4 className="font-medium text-stone-900">Ms. Pathumma V M</h4>
              <p className="text-xs text-stone-500 mt-1">Junior Assistant</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#1e3a5f] text-white font-serif text-lg">A</div>
              <h4 className="font-medium text-stone-900">Ms. Arisa P A</h4>
              <p className="text-xs text-stone-500 mt-1">Junior Assistant</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
