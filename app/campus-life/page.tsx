/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Campus Life",
  description: "Discover vibrant campus life at Ilahia College — clubs, cells, sports, arts, library and student facilities.",
  openGraph: { title: "Campus Life — Ilahia College of Arts & Science", description: "Discover vibrant campus life at Ilahia College — clubs, cells, sports, arts, library and student facilities." },
};

export default function Page() {
  return (
    <>
      <section className="bg-[#1e3a5f] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl lg:text-5xl text-white mb-4">Campus Life</h1>
          <p className="text-white/80 max-w-2xl mx-auto leading-relaxed">Buzzing with lively and vibrant activities, Ilahia College is always a fun-filled and happy campus.</p>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
            <div className="group relative overflow-hidden rounded-xl aspect-square">
              <img src="https://icas.ac.in/uploads/downloads/coverimages/library_cover.png" alt="College library" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/80 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white font-medium">Library</div>
            </div>
            <div className="group relative overflow-hidden rounded-xl aspect-square">
              <img src="https://icas.ac.in/uploads/downloads/assets/facilities/Computerlab.jpeg" alt="Computer lab" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/80 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white font-medium">Hi-Tech Lab</div>
            </div>
            <div className="group relative overflow-hidden rounded-xl aspect-square">
              <img src="https://icas.ac.in/uploads/downloads/111.png" alt="Sports activities" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/80 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white font-medium">Sports</div>
            </div>
            <div className="group relative overflow-hidden rounded-xl aspect-square">
              <img src="https://icas.ac.in/uploads/downloads/333.png" alt="Arts performance" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/80 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white font-medium">Arts & Culture</div>
            </div>
          </div>
          <div className="mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#5C7A00]">Student Clubs</span>
            <h2 className="font-serif text-3xl text-[#1e3a5f] mt-3 mb-6">Clubs That Make Our Campus Thrive</h2>
            <p className="text-stone-600 max-w-2xl leading-relaxed">Clubs are the heart and soul of the campus. Through various clubs, students pursue their passions, develop new skills and create lasting memories.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-2">SPIC MACAY Heritage Club</h3>
              <div className="text-xs text-[#5C7A00] font-semibold uppercase tracking-wider mb-3">Convenor: Mrs. Akhila Satheesh</div>
              <p className="text-stone-600 text-sm leading-relaxed">Preserving and promoting India's rich cultural heritage through classical music, dance, crafts and traditional art forms.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-2">Nature Club & Green Campus</h3>
              <div className="text-xs text-[#5C7A00] font-semibold uppercase tracking-wider mb-3">Convenor: Ms. Rahana Ismail</div>
              <p className="text-stone-600 text-sm leading-relaxed">Fostering environmental awareness through tree planting, campus clean-ups, nature walks and sustainability projects.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-2">Puzzle Club</h3>
              <div className="text-xs text-[#5C7A00] font-semibold uppercase tracking-wider mb-3">Convenor: Faculty Coordinator</div>
              <p className="text-stone-600 text-sm leading-relaxed">Fostering curiosity, critical thinking and problem-solving through puzzles, quizzes and competitions.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-2">Tourism Club</h3>
              <div className="text-xs text-[#5C7A00] font-semibold uppercase tracking-wider mb-3">Convenor: Faculty Coordinator</div>
              <p className="text-stone-600 text-sm leading-relaxed">Engaging students with diverse heritage and natural beauty through educational tours and workshops.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-2">NDLI Club</h3>
              <div className="text-xs text-[#5C7A00] font-semibold uppercase tracking-wider mb-3">Convenor: Library Team</div>
              <p className="text-stone-600 text-sm leading-relaxed">Promoting the use of National Digital Library of India resources for research and learning.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-2">Literary Club</h3>
              <div className="text-xs text-[#5C7A00] font-semibold uppercase tracking-wider mb-3">Convenor: English Department</div>
              <p className="text-stone-600 text-sm leading-relaxed">A platform for creative writing, reading and literary discussions.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-2">Staff Club</h3>
              <div className="text-xs text-[#5C7A00] font-semibold uppercase tracking-wider mb-3">Convenor: Teaching Staff</div>
              <p className="text-stone-600 text-sm leading-relaxed">A forum for staff members to interact, celebrate and participate in activities together.</p>
            </div>
          </div>
          <div className="mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#5C7A00]">Campus Cells</span>
            <h2 className="font-serif text-3xl text-[#1e3a5f] mt-3 mb-6">The Cells Fueling Our Campus Spirit</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">Placement Cell</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Bridging the gap between academics and professional opportunities through campus placements and internships.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">Women's Cell</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Empowering female students and staff while promoting gender equality and a safe campus environment.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">Anti-Ragging Cell</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Ensuring a safe and inclusive learning environment through awareness and strict anti-ragging measures.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">Anti-Narcotic Cell</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Curbing substance abuse through sensitization programmes, campaigns and volunteer activities.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">Counselling Cell</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Supporting mental health and well-being through confidential counselling and wellness workshops.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">Cultural Committee</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Celebrating diversity through festivals, talent shows, dance and music competitions.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">IT Cell</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Provides advice and expertise on IT strategy, infrastructure, and governance of the college's networks and computer systems.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">Feedback Committee</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Gathers insights from students, faculty and administration on curriculum, teaching methods and campus facilities to drive continuous improvement.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">Academic Council</h3>
              <p className="text-stone-600 text-sm leading-relaxed">A key decision-making body overseeing the academic policies and programmes of the institution.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">Website Committee</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Oversees the development, maintenance and enhancement of the college's official website and online presence.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">PTA Committee</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Fosters partnership between parents, teachers and the college community to support students' educational experience.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">Infrastructure Committee</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Ensures campus facilities are well-maintained, modernised and continuously improved to meet academic and administrative needs.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">Calendar & Time Table Committee</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Responsible for creating and managing the academic calendar and timetables for all courses offered by the college.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">Academic Outcome Committee</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Evaluates student performance data and academic programmes to ensure quality academic outcomes.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">Ilahia Research Council</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Advances academic research and fosters interdisciplinary studies, mentorship and research integrity.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">Canteen Committee</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Oversees canteen operations, ensuring nutritious, affordable and hygienic food options for the campus community.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">Career Guidance and Placement Cell</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Bridges academic learning and professional opportunities through career guidance, workshops and campus placements.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">College Activity Cell</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Organizes extracurricular activities, cultural events, sports competitions and community outreach programmes.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">Library Council</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Manages and enhances the services, resources and infrastructure of the college library.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">Hostel Committee</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Ensures a safe, comfortable and supportive living environment for students residing on campus.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">IEDC Cell</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Fosters innovation and entrepreneurship among students through workshops, mentorship and startup incubation support.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">ILIC (IIC) Club</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Promotes innovation and entrepreneurship through workshops, industry visits and ideation sessions.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">Minority Cell</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Empowers students from minority communities and supports their education and campus activities.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">e-Governance Committee</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Oversees the functioning and improvement of the college's AES software and e-governance initiatives.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">Internal Complaints Committee</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Constituted per UGC regulations to address sexual harassment complaints of women employees and students.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">Students Welfare and Appeal Committee</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Addresses student concerns and grievances, ensuring their rights and well-being are upheld.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">Admission Committee</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Facilitates a transparent, efficient and student-centric admission process for the college.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">Students' Grievance and Redressal Committee</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Resolves student concerns fairly and transparently, bridging students and the administration.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">NSS Committee</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Engages students in community service activities under the National Service Scheme of the Government of India.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">Sports Committee</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Organizes sports activities to enhance physical fitness and participant interest in extracurricular sports.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">SC/ST/OBC Committee</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Resolves issues related to SC/ST/OBC employees and students, ensuring equal opportunity and social justice.</p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">Health Assurance Cell</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Promotes physical and mental well-being through health camps, wellness workshops and awareness programmes.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-stone-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#5C7A00]">Straight From Campus</span>
            <h2 className="font-serif text-3xl lg:text-4xl text-[#1e3a5f] mt-3">Photo Gallery</h2>
            <p className="text-stone-600 max-w-2xl leading-relaxed mt-4">A glimpse of everyday life at Ilahia College — events, activities and moments from around campus.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="group relative overflow-hidden rounded-xl aspect-square">
              <img src="https://icas.ac.in/uploads/downloads/111.png" alt="Campus life at Ilahia College" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
            </div>
            <div className="group relative overflow-hidden rounded-xl aspect-square">
              <img src="https://icas.ac.in/uploads/downloads/777.png" alt="Student activities at Ilahia College" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
            </div>
            <div className="group relative overflow-hidden rounded-xl aspect-square">
              <img src="https://icas.ac.in/uploads/downloads/555.png" alt="Cultural events at Ilahia College" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
            </div>
            <div className="group relative overflow-hidden rounded-xl aspect-square">
              <img src="https://icas.ac.in/uploads/downloads/888.png" alt="Campus moments at Ilahia College" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
            </div>
            <div className="group relative overflow-hidden rounded-xl aspect-square">
              <img src="https://icas.ac.in/uploads/downloads/444.png" alt="Student life at Ilahia College" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
            </div>
            <div className="group relative overflow-hidden rounded-xl aspect-square">
              <img src="https://icas.ac.in/uploads/downloads/333.png" alt="College events at Ilahia College" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
            </div>
            <div className="group relative overflow-hidden rounded-xl aspect-square">
              <img src="https://icas.ac.in/uploads/downloads/222.png" alt="Campus gathering at Ilahia College" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
            </div>
            <div className="group relative overflow-hidden rounded-xl aspect-square">
              <img src="https://icas.ac.in/uploads/downloads/666.png" alt="College celebrations at Ilahia College" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
