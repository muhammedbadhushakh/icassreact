/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";
import FacultySection from "@/components/FacultySection";

export const metadata: Metadata = {
  title: "Psychology — Departments",
  description: "BSc and MSc Psychology — combining rigorous theory with practical training and internships.",
  openGraph: { title: "Psychology — Departments — Ilahia College of Arts & Science", description: "BSc and MSc Psychology — combining rigorous theory with practical training and internships." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Departments", "href": "/departments"}, {"label": "Psychology"}]}
        eyebrow="Our Departments"
        title="Psychology"
        sub="BSc and MSc Psychology — combining rigorous theory with practical training and internships."
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZUArLFvtbSyoqweREjlshPiX7FdUoi1Ibl38FQt-1MQ&s=10"
      />
      <FacultySection dept="psychology" />
      <SubpageLayout group="Departments" current="/departments/psychology">
          <p>The Department of Psychology offers a scientifically grounded understanding of human behaviour and mental processes, supported by structured practicals, internships and close ties to the College's Counselling Centre.</p>
          <h2>Programmes offered</h2>
          <ul>
            <li>BSc Psychology</li>
            <li>MSc Psychology</li>
          </ul>
          <h2>HOD Message</h2>
          <p>The Department of Psychology was started from the academic year 2020-21 under the headship of Clinical Psychologist, Mr. Nelson Mathew. Two academic programs – B.Sc. Psychology (3 years) and M.Sc. Psychology (2 years) are offered, following the revised MG University syllabus. The curriculum includes practical, research project, internship, field trip, workshop and other learning experiences, enhanced through real life applications and practical experience in our lab. A counselling centre also functions in the department.</p>
          <p style={{ fontStyle: "italic", color: "#78716c" }}>— Mr. Akhil T Chandran, Head of Department</p>
          <h2>Department highlights</h2>
          <ul>
            <li>Dedicated psychology lab for practical sessions</li>
            <li>Internship opportunities with clinics, schools and NGOs</li>
            <li>Close collaboration with the College Counselling Centre</li>
            <li>Focus on both clinical and applied/organisational psychology</li>
          </ul>
      </SubpageLayout>
      <section className="ic-content-section ic-vm-section">
        <div className="ic-vm-grid">
          <div className="ic-vm-card">
            <span className="ic-vm-eyebrow">Our Vision</span>
            <h3>Vision</h3>
            <p>The Department of Psychology aspires to impart and advance psychological skills, knowledge, values and ethics in service to humanity.</p>
          </div>
          <div className="ic-vm-card">
            <span className="ic-vm-eyebrow">Our Mission</span>
            <h3>Mission</h3>
            <p>To nurture students to become intellectually competent through scientific studies of human behavior, emotion, and thought. To promote overall development of personality and well being among the students. To contribute to public understanding of psychology and its applications. To enhance human well-being through high quality education, research, and services. To cultivate professional ethics, a sense of social responsibility, cultural sensitivity, and good citizenship in students.</p>
          </div>
        </div>
      </section>
    </>
  );
}
