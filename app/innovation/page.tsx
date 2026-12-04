/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Innovation",
  description: "Innovation and entrepreneurship at Ilahia College — IEDC, hackathons, research council and industry collaborations.",
  openGraph: { title: "Innovation — Ilahia College of Arts & Science", description: "Innovation and entrepreneurship at Ilahia College — IEDC, hackathons, research council and industry collaborations." },
};

export default function Page() {
  return (
    <>
      <section className="bg-[#1e3a5f] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl lg:text-5xl text-white mb-4">Innovation</h1>
          <p className="text-white/80 max-w-2xl mx-auto leading-relaxed">Fostering creativity, research and entrepreneurship among students and faculty.</p>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-stone-50 p-8 rounded-2xl border border-stone-200">
              <h2 className="font-serif text-2xl text-[#1e3a5f] mb-4">IEDC Ilahia</h2>
              <p className="text-stone-600 leading-relaxed mb-4">The Innovation and Entrepreneurship Development Cell (IEDC) at Ilahia College nurtures entrepreneurial mindset and supports student startups through mentorship, workshops and funding guidance.</p>
              <p className="text-stone-600 leading-relaxed">The cell organizes hackathons, ideation contests and industry interactions to help students transform innovative ideas into viable ventures.</p>
            </div>
            <div className="bg-stone-50 p-8 rounded-2xl border border-stone-200">
              <h2 className="font-serif text-2xl text-[#1e3a5f] mb-4">Ilahia Research Council</h2>
              <p className="text-stone-600 leading-relaxed mb-4">The Ilahia Research Council is committed to advancing academic research and fostering intellectual rigor across disciplines.</p>
              <p className="text-stone-600 leading-relaxed">Through workshops, seminars and conferences, the council cultivates a culture of inquiry, critical thinking and ethical research practices.</p>
            </div>
          </div>
          <div className="mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#5C7A00]">Recent Events</span>
            <h2 className="font-serif text-3xl text-[#1e3a5f] mt-3 mb-6">Innovation in Action</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
                <h3 className="font-serif text-lg text-[#1e3a5f] mb-2">HACK X 2026</h3>
                <p className="text-stone-600 text-sm leading-relaxed">A 24-hour innovation hackathon organized by IEDC in association with the Department of Computer Science.</p>
              </div>
              <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
                <h3 className="font-serif text-lg text-[#1e3a5f] mb-2">ICAS INFOBRAIN</h3>
                <p className="text-stone-600 text-sm leading-relaxed">Inauguration of the Computer Science Association for academic and technical activities.</p>
              </div>
              <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
                <h3 className="font-serif text-lg text-[#1e3a5f] mb-2">Entrepreneurship Talk</h3>
                <p className="text-stone-600 text-sm leading-relaxed">Session on Entrepreneurship and Start-up Investment by industry experts from Kerala Start-up Mission.</p>
              </div>
            </div>
          </div>
          <div className="bg-[#1e3a5f] rounded-2xl p-8 lg:p-12">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-serif text-[#5C7A00] mb-2">50+</div>
                <div className="text-white/80 text-sm">Recruiters</div>
              </div>
              <div>
                <div className="text-3xl font-serif text-[#5C7A00] mb-2">20+</div>
                <div className="text-white/80 text-sm">Publications</div>
              </div>
              <div>
                <div className="text-3xl font-serif text-[#5C7A00] mb-2">7 LPA</div>
                <div className="text-white/80 text-sm">Highest Salary Package</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-stone-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#5C7A00]">Office Bearers</span>
            <h2 className="font-serif text-3xl lg:text-4xl text-[#1e3a5f] mt-3">IIC & IEDC Leadership</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5 text-center">
              <h4 className="font-medium text-stone-900 text-sm">Dr. Divya U</h4>
              <p className="text-xs text-stone-500 mt-1">President, Nodal Officer (IIC)</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5 text-center">
              <h4 className="font-medium text-stone-900 text-sm">Ms. Anumol K J</h4>
              <p className="text-xs text-stone-500 mt-1">Secretary, IIC</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5 text-center">
              <h4 className="font-medium text-stone-900 text-sm">Mr. Akhil T Chandran</h4>
              <p className="text-xs text-stone-500 mt-1">Member, IIC / YIP Ambassador</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5 text-center">
              <h4 className="font-medium text-stone-900 text-sm">Akhila Satheesh</h4>
              <p className="text-xs text-stone-500 mt-1">Member, IIC</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5 text-center">
              <h4 className="font-medium text-stone-900 text-sm">Mrs. Nija Ibrahim</h4>
              <p className="text-xs text-stone-500 mt-1">Nodal Officer, IEDC</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5 text-center">
              <h4 className="font-medium text-stone-900 text-sm">Mrs. Anumol K J</h4>
              <p className="text-xs text-stone-500 mt-1">Nodal Officer 2, IEDC</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5 text-center">
              <h4 className="font-medium text-stone-900 text-sm">Mrs. Sandhya Venugopal</h4>
              <p className="text-xs text-stone-500 mt-1">Member, IEDC</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#5C7A00]">More Events</span>
            <h2 className="font-serif text-3xl lg:text-4xl text-[#1e3a5f] mt-3">Recent Innovation Activities</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00]">Innovation</span>
              <h4 className="font-serif text-lg text-[#1e3a5f] mt-2 mb-1">IEDC Startup Summit</h4>
              <p className="text-xs text-stone-500">6-7 March 2026 · Amal Jyothi College of Engineering, Kanjirapally</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00]">Innovation</span>
              <h4 className="font-serif text-lg text-[#1e3a5f] mt-2 mb-1">Skill Connect 2026</h4>
              <p className="text-xs text-stone-500">21-22 January 2026 · MG University, Kottayam</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00]">Innovation</span>
              <h4 className="font-serif text-lg text-[#1e3a5f] mt-2 mb-1">IEDC Summit 2025</h4>
              <p className="text-xs text-stone-500">22 December 2025 · LBS College of Engineering, Kasargod</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00]">Hackathon</span>
              <h4 className="font-serif text-lg text-[#1e3a5f] mt-2 mb-1">Codex 2026 Gen AI Hackathon</h4>
              <p className="text-xs text-stone-500">27-28 January 2026 · TKM Institute of Technology — Team Cvaki, 2nd Place</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00]">Hackathon</span>
              <h4 className="font-serif text-lg text-[#1e3a5f] mt-2 mb-1">Hack-arthon 2.0</h4>
              <p className="text-xs text-stone-500">15-16 December 2025 · AISSIPACE, Al-Ameen College — Best Start-Up Award</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
