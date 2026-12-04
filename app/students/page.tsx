/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Students",
  description: "Student information at Ilahia College — rules and regulations, hostel, physical education, lab rules and library rules.",
  openGraph: { title: "Students — Ilahia College of Arts & Science", description: "Student information at Ilahia College — rules and regulations, hostel, physical education, lab rules and library rules." },
};

export default function Page() {
  return (
    <>
      <section className="bg-[#1e3a5f] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl lg:text-5xl text-white mb-4">Students</h1>
          <p className="text-white/80 max-w-2xl mx-auto leading-relaxed">Important guidelines, rules and resources for our students.</p>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#5C7A00]">Discipline</span>
              <h2 className="font-serif text-3xl text-[#1e3a5f] mt-3 mb-6">Rules & Regulations</h2>
              <div className="space-y-4 text-stone-600 text-sm leading-relaxed">
                <p>Students are expected to come to the college before the bell in neat and clean dress. They must conform to the high standards of modesty maintained by the institution.</p>
                <p>All men students are expected to wear pants and shirts. Women students are expected to wear Salwar Kameez. College uniform is required on Monday, Tuesday, Thursday and Friday; colour dress is allowed on Wednesday.</p>
                <p>Students should be regular and punctual in attending classes and all activities connected with the college. Strict silence should be maintained during class hours in classrooms, library, laboratory, examination halls and college premises.</p>
                <p>Use of books, magazines and other materials not approved by the principal will not be permitted in the college campus. Students are expected to take care of college property and help keep the premises neat and clean.</p>
                <p>Ragging in any form inside or outside the college campus and hostel is banned. Eve-teasing is strictly prohibited and offenders will be dismissed from the college.</p>
                <p>Any kind of political activity is banned in the college campus. Students coming by two-wheelers must wear helmets and possess a valid driving license.</p>
              </div>
            </div>
            <div className="space-y-8">
              <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
                <h3 className="font-serif text-xl text-[#1e3a5f] mb-4">Hostel Rules</h3>
                <ul className="space-y-3 text-sm text-stone-600">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 rounded-full bg-[#B6FF00] shrink-0" />
                    Rooms once allotted will not be changed during the academic year.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 rounded-full bg-[#B6FF00] shrink-0" />
                    Unauthorized use of electrical appliances will lead to expulsion.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 rounded-full bg-[#B6FF00] shrink-0" />
                    Day scholars are not permitted to enter the hostel.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 rounded-full bg-[#B6FF00] shrink-0" />
                    Students should reach their rooms before 6:30 pm.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 rounded-full bg-[#B6FF00] shrink-0" />
                    Ragging in any form is totally prohibited in the hostel.
                  </li>
                </ul>
              </div>
              <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
                <h3 className="font-serif text-xl text-[#1e3a5f] mb-4">Physical Education</h3>
                <p className="text-sm text-stone-600 leading-relaxed">No candidate will be exempted from physical education classes except on valid grounds. Games can be played between 3:30 pm and 5:30 pm on all working days of the college.</p>
              </div>
              <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
                <h3 className="font-serif text-xl text-[#1e3a5f] mb-4">Lab Rules</h3>
                <ul className="space-y-2 text-sm text-stone-600">
                  <li>• Maintain silence inside the labs.</li>
                  <li>• Playing games and chatting are strictly prohibited.</li>
                  <li>• Students should work only in their assigned systems.</li>
                  <li>• Chewable items are prohibited inside the lab.</li>
                  <li>• Sign the log book before using the computer.</li>
                </ul>
              </div>
              <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
                <h3 className="font-serif text-xl text-[#1e3a5f] mb-4">Library Rules</h3>
                <ul className="space-y-2 text-sm text-stone-600">
                  <li>• Strict silence should be observed in the library.</li>
                  <li>• Bring your identity card whenever you visit the library.</li>
                  <li>• Books can be borrowed for 14 days, renewable for another 14 days.</li>
                  <li>• Late return attracts fines as per library rules.</li>
                  <li>• ID card is not transferable.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#5C7A00]">Attendance</span>
            <h2 className="font-serif text-3xl text-[#1e3a5f] mt-3 mb-6">Attendance & Leave of Absence</h2>
            <ul className="space-y-2 text-sm text-stone-600 list-disc pl-5">
              <li>No student may absent themselves without prior permission from the mentor and HOD.</li>
              <li>An absence of one hour or more in a session is marked as absent for half a day.</li>
              <li>Sick leave requires a medical certificate submitted on the first day back; late certificates are not considered.</li>
              <li>Leave beyond three days requires the student to meet the principal along with a parent.</li>
              <li>Students need 100% attendance where possible, with a minimum of 75% required to sit university exams.</li>
            </ul>
          </div>
          <div className="mb-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#5C7A00]">Sustainability</span>
            <h2 className="font-serif text-3xl text-[#1e3a5f] mt-3 mb-6">Waste Disposal</h2>
            <ul className="space-y-2 text-sm text-stone-600 list-disc pl-5">
              <li>Green dustbins are meant for wet and biodegradable waste.</li>
              <li>Blue dustbins are meant for plastic wrappers and non-biodegradable waste.</li>
              <li>Yellow dustbins are meant for papers and glass bottles.</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="py-20 bg-stone-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#5C7A00]">Representation</span>
            <h2 className="font-serif text-3xl lg:text-4xl text-[#1e3a5f] mt-3">Student Council Members</h2>
          </div>
          <div className="overflow-x-auto bg-white rounded-xl border border-stone-200 p-6">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-stone-300">
                  <th className="py-3 pr-4 text-xs font-semibold uppercase tracking-wider text-stone-500">Course</th>
                  <th className="py-3 pr-4 text-xs font-semibold uppercase tracking-wider text-stone-500">1st Year Reps</th>
                  <th className="py-3 pr-4 text-xs font-semibold uppercase tracking-wider text-stone-500">2nd Year Reps</th>
                  <th className="py-3 text-xs font-semibold uppercase tracking-wider text-stone-500">3rd Year Reps</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-stone-200">
                  <td className="py-3 pr-4 text-sm font-medium text-stone-900">BSc Psychology</td>
                  <td className="py-3 pr-4 text-xs text-stone-600">ALI AKBER T M, DIYA AJI</td>
                  <td className="py-3 pr-4 text-xs text-stone-600">JISSMOL GEORGE</td>
                  <td className="py-3 text-xs text-stone-600">ARYA S NAIR</td>
                </tr>
                <tr className="border-b border-stone-200">
                  <td className="py-3 pr-4 text-sm font-medium text-stone-900">BSc Cyber Forensic</td>
                  <td className="py-3 pr-4 text-xs text-stone-600">AJMAL A K, FAISA SHAMSUDHEEN</td>
                  <td className="py-3 pr-4 text-xs text-stone-600">-</td>
                  <td className="py-3 text-xs text-stone-600">-</td>
                </tr>
                <tr className="border-b border-stone-200">
                  <td className="py-3 pr-4 text-sm font-medium text-stone-900">BBA</td>
                  <td className="py-3 pr-4 text-xs text-stone-600">MUHAMMED YASIN, SHADHIYA MIRZA K A</td>
                  <td className="py-3 pr-4 text-xs text-stone-600">ALTHAF NAJEEB, SANIYA MANOJ</td>
                  <td className="py-3 text-xs text-stone-600">VARGHESEKUTTY ELDHOSE, FATHIMA K S</td>
                </tr>
                <tr className="border-b border-stone-200">
                  <td className="py-3 pr-4 text-sm font-medium text-stone-900">BCA</td>
                  <td className="py-3 pr-4 text-xs text-stone-600">ABHINU GOPI, MEHBIN NAZEER, FAISAL P N, SHEFEENA K N</td>
                  <td className="py-3 pr-4 text-xs text-stone-600">ASLAM AZIZ, NAINA NASEER, ABDUL KHADEEM P A, NASREENA K SIDHICK</td>
                  <td className="py-3 text-xs text-stone-600">ABDUL BASITH, VISHNUPRIYA SHIJU</td>
                </tr>
                <tr className="border-b border-stone-200">
                  <td className="py-3 pr-4 text-sm font-medium text-stone-900">BA English</td>
                  <td className="py-3 pr-4 text-xs text-stone-600">-</td>
                  <td className="py-3 pr-4 text-xs text-stone-600">SHUHAIB C, FATHIMATHU ZAHADHIYA N H</td>
                  <td className="py-3 text-xs text-stone-600">ASNA KASSIM</td>
                </tr>
                <tr className="border-b border-stone-200">
                  <td className="py-3 pr-4 text-sm font-medium text-stone-900">BA Economics</td>
                  <td className="py-3 pr-4 text-xs text-stone-600">AKBARSHA P S, FATHIMA NAZRIN K N</td>
                  <td className="py-3 pr-4 text-xs text-stone-600">AALIYA E S</td>
                  <td className="py-3 text-xs text-stone-600">SAJMI M I</td>
                </tr>
                <tr className="border-b border-stone-200">
                  <td className="py-3 pr-4 text-sm font-medium text-stone-900">BCom Computer Model I</td>
                  <td className="py-3 pr-4 text-xs text-stone-600">MUHAMMED ANEES, ABEENA K ABU</td>
                  <td className="py-3 pr-4 text-xs text-stone-600">MUHAMMED ASLAM K A, FATHIMA K S</td>
                  <td className="py-3 text-xs text-stone-600">MUHAMMED MUSTHAFA, IRFANA IZATH</td>
                </tr>
                <tr className="border-b border-stone-200">
                  <td className="py-3 pr-4 text-sm font-medium text-stone-900">BCom Tax</td>
                  <td className="py-3 pr-4 text-xs text-stone-600">IHSAN ALI, SUMAYYA SHEMEER</td>
                  <td className="py-3 pr-4 text-xs text-stone-600">A J SAJIDUL AMAN, SULFATH P S</td>
                  <td className="py-3 text-xs text-stone-600">DEVI REJI</td>
                </tr>
                <tr className="border-b border-stone-200">
                  <td className="py-3 pr-4 text-sm font-medium text-stone-900">BCom Computer Model II</td>
                  <td className="py-3 pr-4 text-xs text-stone-600">FITHA FATHIMA V S, ABINAS ABOOBACKER</td>
                  <td className="py-3 pr-4 text-xs text-stone-600">ANVAR M AN, SAHALA P M</td>
                  <td className="py-3 text-xs text-stone-600">-</td>
                </tr>
                <tr className="border-b border-stone-200">
                  <td className="py-3 pr-4 text-sm font-medium text-stone-900">MSc Psychology</td>
                  <td className="py-3 pr-4 text-xs text-stone-600">AFNAN K A</td>
                  <td className="py-3 pr-4 text-xs text-stone-600">GIFTY MARIYA MARTIN</td>
                  <td className="py-3 text-xs text-stone-600">-</td>
                </tr>
                <tr className="border-b border-stone-200">
                  <td className="py-3 pr-4 text-sm font-medium text-stone-900">MCom Tax</td>
                  <td className="py-3 pr-4 text-xs text-stone-600">FAHIS EBRAHIM</td>
                  <td className="py-3 pr-4 text-xs text-stone-600">SWALIHA ABDULLA, ARAVIND ASHOK</td>
                  <td className="py-3 text-xs text-stone-600">-</td>
                </tr>
                <tr className="border-b border-stone-200">
                  <td className="py-3 pr-4 text-sm font-medium text-stone-900">MA English</td>
                  <td className="py-3 pr-4 text-xs text-stone-600">FARZANA RAZAK</td>
                  <td className="py-3 pr-4 text-xs text-stone-600">VIDYA VIJAY MOHAN</td>
                  <td className="py-3 text-xs text-stone-600">-</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#5C7A00]">Support</span>
            <h2 className="font-serif text-3xl lg:text-4xl text-[#1e3a5f] mt-3">Grievance Redressal Portal</h2>
          </div>
          <p className="text-sm text-stone-600 leading-relaxed mb-6 text-center">A platform for redressal of genuine student grievances, in line with UGC and AICTE guidelines.</p>
          <div className="grid sm:grid-cols-3 gap-4 text-sm text-stone-600">
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">Drop a letter in the Grievance/Suggestion Box in front of the office.</div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">Reach out to the respective faculty members directly.</div>
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-5">
              Mail to
              {" "}
              <a href="mailto:grievance@icas.ac.in" className="text-[#1e3a5f] font-medium">grievance@icas.ac.in</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
