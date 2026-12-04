/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";
import FacultySection from "@/components/FacultySection";

export const metadata: Metadata = {
  title: "Computer Science — Departments",
  description: "BCA (Hons), BSc Cyber Forensic and MSc Computer Science — with cutting-edge labs and a strong coding culture.",
  openGraph: { title: "Computer Science — Departments — Ilahia College of Arts & Science", description: "BCA (Hons), BSc Cyber Forensic and MSc Computer Science — with cutting-edge labs and a strong coding culture." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Departments", "href": "/departments"}, {"label": "Computer Science"}]}
        eyebrow="Our Departments"
        title="Computer Science"
        sub="BCA (Hons), BSc Cyber Forensic and MSc Computer Science — with cutting-edge labs and a strong coding culture."
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpqrsfFhMwPgp_io-kpIclXxZqmkrvLLM-sNfariHvHw&s=10"
      />
      <FacultySection dept="computer-science" />
      <SubpageLayout group="Departments" current="/departments/computer-science">
          <p>The Department of Computer Science is one of the most active departments at Ilahia College, offering programmes that combine strong theoretical foundations with hands-on, industry-relevant practice. The department maintains hi-tech computer labs and encourages a vibrant coding and problem-solving culture among students.</p>
          <h2>Programmes offered</h2>
          <ul>
            <li>BCA (Hons)</li>
            <li>BSc Cyber Forensic</li>
            <li>MSc Computer Science</li>
          </ul>
          <h2>Program Scope</h2>
          <p>Students who have completed this degree can find employment opportunities in various sectors, including government organizations, IT companies, banking and financial institutions, telecommunications, education, and healthcare.</p>
          <h2>Learning Scope</h2>
          <p>Programming, database management, networking, software engineering, web development, and IT project management.</p>
          <h2>Career Progressions</h2>
          <p>Career progression typically moves from Software Developer to Senior Engineer, then to Software Architect, Technical Lead, Engineering Manager, Director of Engineering, and eventually CTO or VP of Technology.</p>
          <h2>HOD Message</h2>
          <p>The department of Computer Science was established to meet the demand for well qualified computer professionals. The programmes offered by our department are job oriented which not only impart knowledge but also make one competitive at the global level. The department has a very active departmental association named “ICAS INFOBRAIN”, to identify and nurture the talents of the students.</p>
          <p style={{ fontStyle: "italic", color: "#78716c" }}>— Ms. Deepa N Namboothiri, Head of Department</p>
          <h2>Department highlights</h2>
          <ul>
            <li>Dedicated hi-tech computer and networking labs</li>
            <li>Focus on programming, cyber security and forensic analysis skills</li>
            <li>Active Computer Science Association hosting technical events and inaugurations</li>
            <li>Industry-aligned electives and project-based learning</li>
          </ul>
      </SubpageLayout>
      <section className="ic-content-section ic-vm-section">
        <div className="ic-vm-grid">
          <div className="ic-vm-card">
            <span className="ic-vm-eyebrow">Our Vision</span>
            <h3>Vision</h3>
            <p>Be a centre of excellence committed in training and moulding the students to meet the demands and challenges of the changing world.</p>
          </div>
          <div className="ic-vm-card">
            <span className="ic-vm-eyebrow">Our Mission</span>
            <h3>Mission</h3>
            <p>To educate the youth to seek employment and occupy high position in the industry and society. To transform the youth as leaders who are intellectually competent. To equip the students to become good IT professionals.</p>
          </div>
        </div>
      </section>
    </>
  );
}
