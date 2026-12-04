/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Departments",
  description: "Explore academic departments at Ilahia College — Computer Science, Commerce, Management, English, Psychology, Economics and more.",
  openGraph: { title: "Departments — Ilahia College of Arts & Science", description: "Explore academic departments at Ilahia College — Computer Science, Commerce, Management, English, Psychology, Economics and more." },
};

export default function Page() {
  return (
    <>
      <section className="bg-[#1e3a5f] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl lg:text-5xl text-white mb-4">Departments</h1>
          <p className="text-white/80 max-w-2xl mx-auto leading-relaxed">Our departments combine academic rigour with practical exposure, guided by experienced faculty and active student associations.</p>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-stone-50 p-8 rounded-2xl border border-stone-200 hover:-translate-y-1 transition-transform">
              <h2 className="font-serif text-xl text-[#1e3a5f] mb-2">Computer Science</h2>
              <div className="text-xs text-[#5C7A00] font-semibold uppercase tracking-wider mb-4">HOD: Ms. Deepa N Namboothiri</div>
              <p className="text-stone-600 text-sm leading-relaxed mb-6">Be a centre of excellence committed in training and moulding students to meet the demands of the changing world.</p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs bg-white border border-stone-200 px-3 py-1 rounded-full text-stone-600">BCA</span>
                <span className="text-xs bg-white border border-stone-200 px-3 py-1 rounded-full text-stone-600">BCA (Hons.)</span>
                <span className="text-xs bg-white border border-stone-200 px-3 py-1 rounded-full text-stone-600">BSc Cyber Forensic</span>
                <span className="text-xs bg-white border border-stone-200 px-3 py-1 rounded-full text-stone-600">BSc CS</span>
                <span className="text-xs bg-white border border-stone-200 px-3 py-1 rounded-full text-stone-600">MSc Computer Science</span>
                <div className="mt-6 pt-6 border-t border-stone-200">
                  <div className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-3">Faculty</div>
                  <ul className="space-y-1.5">
                    <li className="text-sm text-stone-600">Ms. Sini E M</li>
                    <li className="text-sm text-stone-600">Ms. Shyni T Ummer</li>
                    <li className="text-sm text-stone-600">Ms. Raseela M K</li>
                    <li className="text-sm text-stone-600">Ms. Anilamol M M</li>
                    <li className="text-sm text-stone-600">Ms. Anumol K J</li>
                    <li className="text-sm text-stone-600">Ms. Anu P Abraham</li>
                    <li className="text-sm text-stone-600">Ms. Reshmi Revi</li>
                    <li className="text-sm text-stone-600">Ms. Ardra Krishna</li>
                    <li className="text-sm text-stone-600">Ms. Akshaya A H</li>
                    <li className="text-sm text-stone-600">Ms. Sakkiya Parvin</li>
                    <li className="text-sm text-stone-600">Ms. Sneha Babuji</li>
                    <li className="text-sm text-stone-600">Ms. Arathy Surendran</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-stone-50 p-8 rounded-2xl border border-stone-200 hover:-translate-y-1 transition-transform">
              <h2 className="font-serif text-xl text-[#1e3a5f] mb-2">Commerce</h2>
              <div className="text-xs text-[#5C7A00] font-semibold uppercase tracking-wider mb-4">HOD: Mr. Rajeev K K</div>
              <p className="text-stone-600 text-sm leading-relaxed mb-6">To transform students to be competent to play a major role in financial, business and accounting matters nationally and globally.</p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs bg-white border border-stone-200 px-3 py-1 rounded-full text-stone-600">B.Com Accounting</span>
                <span className="text-xs bg-white border border-stone-200 px-3 py-1 rounded-full text-stone-600">B.Com Finance & Taxation</span>
                <span className="text-xs bg-white border border-stone-200 px-3 py-1 rounded-full text-stone-600">B.Com Logistics</span>
                <span className="text-xs bg-white border border-stone-200 px-3 py-1 rounded-full text-stone-600">M.Com (Finance)</span>
                <div className="mt-6 pt-6 border-t border-stone-200">
                  <div className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-3">Faculty</div>
                  <ul className="space-y-1.5">
                    <li className="text-sm text-stone-600">Ms Sajeena P E</li>
                    <li className="text-sm text-stone-600">Ms Haseena P M</li>
                    <li className="text-sm text-stone-600">Ms. Nija Rasheed</li>
                    <li className="text-sm text-stone-600">Ms. Anitha A R</li>
                    <li className="text-sm text-stone-600">Ms Shaliya Sherief</li>
                    <li className="text-sm text-stone-600">Ms. Aswathy A G</li>
                    <li className="text-sm text-stone-600">Ms. Jesna Jobin</li>
                    <li className="text-sm text-stone-600">Ms. Surya Sudhakaran</li>
                    <li className="text-sm text-stone-600">Ms. Manju Jithesh</li>
                    <li className="text-sm text-stone-600">Ms. Salma Beevi K A</li>
                    <li className="text-sm text-stone-600">Ms. Nesmi M E</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-stone-50 p-8 rounded-2xl border border-stone-200 hover:-translate-y-1 transition-transform">
              <h2 className="font-serif text-xl text-[#1e3a5f] mb-2">Management Studies</h2>
              <div className="text-xs text-[#5C7A00] font-semibold uppercase tracking-wider mb-4">HOD: Ms Sandhya Venugopal</div>
              <p className="text-stone-600 text-sm leading-relaxed mb-6">To mould a team of world class professionals with global perspective.</p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs bg-white border border-stone-200 px-3 py-1 rounded-full text-stone-600">BBA</span>
                <span className="text-xs bg-white border border-stone-200 px-3 py-1 rounded-full text-stone-600">BBA (Hons.)</span>
                <div className="mt-6 pt-6 border-t border-stone-200">
                  <div className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-3">Faculty</div>
                  <ul className="space-y-1.5">
                    <li className="text-sm text-stone-600">Ms Ashna Salim</li>
                    <li className="text-sm text-stone-600">Ms. Divya E</li>
                    <li className="text-sm text-stone-600">Ms.Sarah Rasheed</li>
                    <li className="text-sm text-stone-600">Ms. Alifna Mytheen</li>
                    <li className="text-sm text-stone-600">Ms. Jomol Joy</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-stone-50 p-8 rounded-2xl border border-stone-200 hover:-translate-y-1 transition-transform">
              <h2 className="font-serif text-xl text-[#1e3a5f] mb-2">English</h2>
              <div className="text-xs text-[#5C7A00] font-semibold uppercase tracking-wider mb-4">HOD: Dr. Divya U</div>
              <p className="text-stone-600 text-sm leading-relaxed mb-6">To create a vibrant learning environment that empowers students with skills in English language and literature.</p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs bg-white border border-stone-200 px-3 py-1 rounded-full text-stone-600">BA English</span>
                <span className="text-xs bg-white border border-stone-200 px-3 py-1 rounded-full text-stone-600">MA English</span>
                <div className="mt-6 pt-6 border-t border-stone-200">
                  <div className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-3">Faculty</div>
                  <ul className="space-y-1.5">
                    <li className="text-sm text-stone-600">Ms.Jeseena V M</li>
                    <li className="text-sm text-stone-600">Ms. Aneesa M Y</li>
                    <li className="text-sm text-stone-600">Ms. Soniya C N</li>
                    <li className="text-sm text-stone-600">Ms. Akhila Satheesh</li>
                    <li className="text-sm text-stone-600">Mr. Siyad Ebrahim</li>
                    <li className="text-sm text-stone-600">Ms. Ahila Babu</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-stone-50 p-8 rounded-2xl border border-stone-200 hover:-translate-y-1 transition-transform">
              <h2 className="font-serif text-xl text-[#1e3a5f] mb-2">Psychology</h2>
              <div className="text-xs text-[#5C7A00] font-semibold uppercase tracking-wider mb-4">HOD: Mr. Akhil T Chandran</div>
              <p className="text-stone-600 text-sm leading-relaxed mb-6">To impart and advance psychological skills, knowledge, values and ethics in service to humanity.</p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs bg-white border border-stone-200 px-3 py-1 rounded-full text-stone-600">BSc Psychology</span>
                <span className="text-xs bg-white border border-stone-200 px-3 py-1 rounded-full text-stone-600">MSc Psychology</span>
                <div className="mt-6 pt-6 border-t border-stone-200">
                  <div className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-3">Faculty</div>
                  <ul className="space-y-1.5">
                    <li className="text-sm text-stone-600">Ms. Britney Boban</li>
                    <li className="text-sm text-stone-600">Ms. Sethulakshmi P V</li>
                    <li className="text-sm text-stone-600">Ms. Safeela A K</li>
                    <li className="text-sm text-stone-600">Ms. Fadiya Ali</li>
                    <li className="text-sm text-stone-600">Ms. Aysha Jina</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-stone-50 p-8 rounded-2xl border border-stone-200 hover:-translate-y-1 transition-transform">
              <h2 className="font-serif text-xl text-[#1e3a5f] mb-2">Economics</h2>
              <div className="text-xs text-[#5C7A00] font-semibold uppercase tracking-wider mb-4">HOD: Ms. Bijina Chandran</div>
              <p className="text-stone-600 text-sm leading-relaxed mb-6">To provide a foundation for lifelong learning and encourage continuous education in economics.</p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs bg-white border border-stone-200 px-3 py-1 rounded-full text-stone-600">BA Economics</span>
                <div className="mt-6 pt-6 border-t border-stone-200">
                  <div className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-3">Faculty</div>
                  <ul className="space-y-1.5">
                    <li className="text-sm text-stone-600">Ms. Anu Babuson</li>
                    <li className="text-sm text-stone-600">Ms. Ambily Vijayan</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-stone-50 p-8 rounded-2xl border border-stone-200 hover:-translate-y-1 transition-transform">
              <h2 className="font-serif text-xl text-[#1e3a5f] mb-2">Mathematics & Statistics</h2>
              <div className="text-xs text-[#5C7A00] font-semibold uppercase tracking-wider mb-4">HOD: Ms. Bindu S</div>
              <p className="text-stone-600 text-sm leading-relaxed mb-6">To be a leading department in mathematical and statistical education and research making a positive impact on society.</p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs bg-white border border-stone-200 px-3 py-1 rounded-full text-stone-600">Complementary Courses</span>
                <div className="mt-6 pt-6 border-t border-stone-200">
                  <div className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-3">Faculty</div>
                  <ul className="space-y-1.5">
                    <li className="text-sm text-stone-600">Ms. Richu Baby</li>
                    <li className="text-sm text-stone-600">Ms. Suminamol Majeed</li>
                    <li className="text-sm text-stone-600">Ms. Farida B</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-stone-50 p-8 rounded-2xl border border-stone-200 hover:-translate-y-1 transition-transform">
              <h2 className="font-serif text-xl text-[#1e3a5f] mb-2">Malayalam & Hindi</h2>
              <div className="text-xs text-[#5C7A00] font-semibold uppercase tracking-wider mb-4">HOD: Ms Rahana Ismail</div>
              <p className="text-stone-600 text-sm leading-relaxed mb-6">Preserving and promoting language, literature and cultural heritage.</p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs bg-white border border-stone-200 px-3 py-1 rounded-full text-stone-600">Language Courses</span>
                <div className="mt-6 pt-6 border-t border-stone-200">
                  <div className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-3">Faculty</div>
                  <ul className="space-y-1.5">
                    <li className="text-sm text-stone-600">Ms Libina K A (Hindi)</li>
                    <li className="text-sm text-stone-600">Ms. Neeraja Sukumaran (Malayalam)</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-stone-50 p-8 rounded-2xl border border-stone-200 hover:-translate-y-1 transition-transform">
              <h2 className="font-serif text-xl text-[#1e3a5f] mb-2">Library & Information Science</h2>
              <div className="text-xs text-[#5C7A00] font-semibold uppercase tracking-wider mb-4">HOD: Mr. Alias K Jose</div>
              <p className="text-stone-600 text-sm leading-relaxed mb-6">To serve the needs of students, faculty and research scholars through a fully automated central library.</p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs bg-white border border-stone-200 px-3 py-1 rounded-full text-stone-600">B.Lib.I.Sc</span>
              </div>
              <div className="mt-6 pt-6 border-t border-stone-200">
                <div className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-3">Faculty</div>
                <ul className="space-y-1.5">
                  <li className="text-sm text-stone-600">Mrs. Benseera. K. B</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
