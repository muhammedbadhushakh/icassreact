/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "IQAC",
  description: "Internal Quality Assurance Cell at Ilahia College — committed to academic excellence, accreditation and continuous improvement.",
  openGraph: { title: "IQAC — Ilahia College of Arts & Science", description: "Internal Quality Assurance Cell at Ilahia College — committed to academic excellence, accreditation and continuous improvement." },
};

export default function Page() {
  return (
    <>
      <section className="bg-[#1e3a5f] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl lg:text-5xl text-white mb-4">Internal Quality Assurance Cell</h1>
          <p className="text-white/80 max-w-2xl mx-auto leading-relaxed">Driving continuous improvement in academic and administrative processes to achieve excellence in higher education.</p>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#5C7A00]">About IQAC</span>
              <h2 className="font-serif text-3xl text-[#1e3a5f] mt-3 mb-6">Commitment to Quality</h2>
              <p className="text-stone-600 leading-relaxed mb-4">The Internal Quality Assurance Cell (IQAC) at Ilahia College is dedicated to promoting and sustaining academic excellence. It works closely with all departments to ensure quality initiatives are implemented effectively.</p>
              <p className="text-stone-600 leading-relaxed mb-4">IQAC organizes workshops, seminars, faculty development programmes and extension activities that contribute to the holistic development of students and staff.</p>
              <p className="text-stone-600 leading-relaxed">The cell also coordinates NAAC accreditation processes, prepares annual quality assurance reports and ensures transparent feedback mechanisms for continuous improvement.</p>
            </div>
            <div className="bg-stone-50 p-8 rounded-2xl border border-stone-200">
              <h3 className="font-serif text-xl text-[#1e3a5f] mb-6">Key Functions</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-stone-600">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#B6FF00] shrink-0" />
                  Development and application of quality benchmarks
                </li>
                <li className="flex items-start gap-3 text-stone-600">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#B6FF00] shrink-0" />
                  Organizing workshops and seminars on quality related themes
                </li>
                <li className="flex items-start gap-3 text-stone-600">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#B6FF00] shrink-0" />
                  Documentation of various programmes and activities
                </li>
                <li className="flex items-start gap-3 text-stone-600">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#B6FF00] shrink-0" />
                  Collection and analysis of feedback from stakeholders
                </li>
                <li className="flex items-start gap-3 text-stone-600">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#B6FF00] shrink-0" />
                  Preparation of Annual Quality Assurance Report (AQAR)
                </li>
                <li className="flex items-start gap-3 text-stone-600">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#B6FF00] shrink-0" />
                  Coordination of accreditation and assessment activities
                </li>
              </ul>
            </div>
          </div>
          <div className="bg-[#1e3a5f] rounded-2xl p-8 lg:p-12 text-center">
            <h3 className="font-serif text-2xl lg:text-3xl text-white mb-4">Accreditation & Recognition</h3>
            <div className="grid md:grid-cols-3 gap-8 mt-8">
              <div className="bg-white/10 rounded-xl p-6">
                <div className="text-3xl font-serif text-[#5C7A00] mb-2">NAAC</div>
                <div className="text-white/80 text-sm">Accredited with B Grade in first cycle</div>
              </div>
              <div className="bg-white/10 rounded-xl p-6">
                <div className="text-3xl font-serif text-[#5C7A00] mb-2">UGC</div>
                <div className="text-white/80 text-sm">Included under U/S 2(f) of UGC Act</div>
              </div>
              <div className="bg-white/10 rounded-xl p-6">
                <div className="text-3xl font-serif text-[#5C7A00] mb-2">ISO</div>
                <div className="text-white/80 text-sm">ISO 9001 Certified since 2014</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-stone-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#5C7A00]">Reconstitution</span>
            <h2 className="font-serif text-3xl lg:text-4xl text-[#1e3a5f] mt-3">IQAC Committee Members</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">Chairperson</div>
              <h4 className="font-medium text-stone-900 text-sm">Dr. Badarudeen Rawther H</h4>
              <p className="text-xs text-stone-500 mt-1">Principal</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">Senior Administrative Officer</div>
              <h4 className="font-medium text-stone-900 text-sm">Mr. Anwar Muhammed</h4>
              <p className="text-xs text-stone-500 mt-1">Administrative Officer</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">Senior Administrative Officer</div>
              <h4 className="font-medium text-stone-900 text-sm">Ms. Zeenath P K</h4>
              <p className="text-xs text-stone-500 mt-1">Head Clerk</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">IQAC Co-ordinator</div>
              <h4 className="font-medium text-stone-900 text-sm">Ms. Bindu S</h4>
              <p className="text-xs text-stone-500 mt-1">Associate Professor, Mathematics</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">Faculty Representative</div>
              <h4 className="font-medium text-stone-900 text-sm">Ms. Deepa N Namboothiri</h4>
              <p className="text-xs text-stone-500 mt-1">Associate Professor, Computer Science</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">Faculty Representative</div>
              <h4 className="font-medium text-stone-900 text-sm">Mr Rajive K K</h4>
              <p className="text-xs text-stone-500 mt-1">Assistant Professor, Commerce</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">Faculty Representative</div>
              <h4 className="font-medium text-stone-900 text-sm">Dr. Divya U</h4>
              <p className="text-xs text-stone-500 mt-1">Assistant Professor, English</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">Faculty Representative</div>
              <h4 className="font-medium text-stone-900 text-sm">Ms. Shyni T Ummer</h4>
              <p className="text-xs text-stone-500 mt-1">Assistant Professor, Computer Science</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">Faculty Representative</div>
              <h4 className="font-medium text-stone-900 text-sm">Ms. Richu Baby</h4>
              <p className="text-xs text-stone-500 mt-1">Assistant Professor, Mathematics</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">Faculty Representative</div>
              <h4 className="font-medium text-stone-900 text-sm">Mr. Ramdas V H</h4>
              <p className="text-xs text-stone-500 mt-1">Assistant Professor, English</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">Faculty Representative</div>
              <h4 className="font-medium text-stone-900 text-sm">Ms. Sandhya Venugopal</h4>
              <p className="text-xs text-stone-500 mt-1">Assistant Professor, BBA</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">Faculty Representative</div>
              <h4 className="font-medium text-stone-900 text-sm">Ms. Shaiha C Assad</h4>
              <p className="text-xs text-stone-500 mt-1">Assistant Professor, Commerce</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">Faculty Representative</div>
              <h4 className="font-medium text-stone-900 text-sm">Ms. Nija Ibrahim</h4>
              <p className="text-xs text-stone-500 mt-1">Assistant Professor, Commerce</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">Faculty Representative</div>
              <h4 className="font-medium text-stone-900 text-sm">Ms. Bijina Chandran T V</h4>
              <p className="text-xs text-stone-500 mt-1">Assistant Professor, Economics</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">Faculty Representative</div>
              <h4 className="font-medium text-stone-900 text-sm">Ms. Rahana Ismail</h4>
              <p className="text-xs text-stone-500 mt-1">Assistant Professor, Malayalam</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">Faculty Representative</div>
              <h4 className="font-medium text-stone-900 text-sm">Mr. Rahul Sanker K</h4>
              <p className="text-xs text-stone-500 mt-1">Assistant Professor, Psychology</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">Faculty Representative</div>
              <h4 className="font-medium text-stone-900 text-sm">Ms. Gibi Issac</h4>
              <p className="text-xs text-stone-500 mt-1">Assistant Professor, Economics</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">Member from Management</div>
              <h4 className="font-medium text-stone-900 text-sm">Mr. C P Muhammed</h4>
              <p className="text-xs text-stone-500 mt-1">Manager</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">Non-Teaching Representative</div>
              <h4 className="font-medium text-stone-900 text-sm">Mr. Alias K Jose</h4>
              <p className="text-xs text-stone-500 mt-1">Librarian</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">Non-Teaching Representative</div>
              <h4 className="font-medium text-stone-900 text-sm">Mr. Hijas Moideen Sha</h4>
              <p className="text-xs text-stone-500 mt-1">System Admin</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">Member from Local Society</div>
              <h4 className="font-medium text-stone-900 text-sm">Mr. Sakeer Hussain</h4>
              <p className="text-xs text-stone-500 mt-1">Ward Member</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">Student Nominee</div>
              <h4 className="font-medium text-stone-900 text-sm">Mr. Bijoy Skaria</h4>
              <p className="text-xs text-stone-500 mt-1">2nd Year, BBA</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">Student Nominee</div>
              <h4 className="font-medium text-stone-900 text-sm">Ms. Aisha Musthaffa</h4>
              <p className="text-xs text-stone-500 mt-1">1st Year, M A English</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">Industry/Employer Nominee</div>
              <h4 className="font-medium text-stone-900 text-sm">Mr. Ajai Basil</h4>
              <p className="text-xs text-stone-500 mt-1">Industry Consultant</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">Industry/Employer Nominee</div>
              <h4 className="font-medium text-stone-900 text-sm">Mr. Prasanth R</h4>
              <p className="text-xs text-stone-500 mt-1">Industry Consultant</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">Alumni Representative</div>
              <h4 className="font-medium text-stone-900 text-sm">Mr. Saifudheen</h4>
              <p className="text-xs text-stone-500 mt-1">Alumni</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">Alumni Representative</div>
              <h4 className="font-medium text-stone-900 text-sm">Mr. Saneesh</h4>
              <p className="text-xs text-stone-500 mt-1">Alumni</p>
            </div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5C7A00] mb-1">PTA Representative</div>
              <h4 className="font-medium text-stone-900 text-sm">Ms. Shameera Thajudheen</h4>
              <p className="text-xs text-stone-500 mt-1">PTA Representative</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#5C7A00]">Reports</span>
            <h2 className="font-serif text-3xl lg:text-4xl text-[#1e3a5f] mt-3">AQAR Yearly Reports</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <a href="#" className="flex items-center justify-between bg-white border border-stone-200 rounded-lg px-5 py-3 text-sm text-stone-700 hover:border-[#1e3a5f] transition-colors">
              <span>AQAR 2023-2024</span>
              <span className="text-[#5C7A00]">→</span>
            </a>
            <a href="#" className="flex items-center justify-between bg-white border border-stone-200 rounded-lg px-5 py-3 text-sm text-stone-700 hover:border-[#1e3a5f] transition-colors">
              <span>AQAR 2022-23</span>
              <span className="text-[#5C7A00]">→</span>
            </a>
            <a href="#" className="flex items-center justify-between bg-white border border-stone-200 rounded-lg px-5 py-3 text-sm text-stone-700 hover:border-[#1e3a5f] transition-colors">
              <span>AQAR 2021-2022</span>
              <span className="text-[#5C7A00]">→</span>
            </a>
            <a href="#" className="flex items-center justify-between bg-white border border-stone-200 rounded-lg px-5 py-3 text-sm text-stone-700 hover:border-[#1e3a5f] transition-colors">
              <span>AQAR 2020-2021</span>
              <span className="text-[#5C7A00]">→</span>
            </a>
            <a href="#" className="flex items-center justify-between bg-white border border-stone-200 rounded-lg px-5 py-3 text-sm text-stone-700 hover:border-[#1e3a5f] transition-colors">
              <span>AQAR 2019-2020</span>
              <span className="text-[#5C7A00]">→</span>
            </a>
            <a href="#" className="flex items-center justify-between bg-white border border-stone-200 rounded-lg px-5 py-3 text-sm text-stone-700 hover:border-[#1e3a5f] transition-colors">
              <span>AQAR 2018-2019</span>
              <span className="text-[#5C7A00]">→</span>
            </a>
            <a href="#" className="flex items-center justify-between bg-white border border-stone-200 rounded-lg px-5 py-3 text-sm text-stone-700 hover:border-[#1e3a5f] transition-colors">
              <span>AQAR 2017-2018</span>
              <span className="text-[#5C7A00]">→</span>
            </a>
            <a href="#" className="flex items-center justify-between bg-white border border-stone-200 rounded-lg px-5 py-3 text-sm text-stone-700 hover:border-[#1e3a5f] transition-colors">
              <span>AQAR 2016-2017</span>
              <span className="text-[#5C7A00]">→</span>
            </a>
            <a href="#" className="flex items-center justify-between bg-white border border-stone-200 rounded-lg px-5 py-3 text-sm text-stone-700 hover:border-[#1e3a5f] transition-colors">
              <span>AQAR 2015-2016</span>
              <span className="text-[#5C7A00]">→</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
