/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";
import FacultySection from "@/components/FacultySection";

export const metadata: Metadata = {
  title: "English — Departments",
  description: "BA and MA English — building strong language, literature and communication foundations.",
  openGraph: { title: "English — Departments — Ilahia College of Arts & Science", description: "BA and MA English — building strong language, literature and communication foundations." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Departments", "href": "/departments"}, {"label": "English"}]}
        eyebrow="Our Departments"
        title="English"
        sub="BA and MA English — building strong language, literature and communication foundations."
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFg5hyhAgNpNPh5kx5mGuzs36Lr1N2loittBAaODoEBw&s=10"
      />
      <FacultySection dept="english" />
      <SubpageLayout group="Departments" current="/departments/english">
          <p>The Department of English nurtures a love of literature alongside strong communication skills, preparing students for careers in education, media, publishing, content writing and beyond.</p>
          <h2>Programmes offered</h2>
          <ul>
            <li>BA English</li>
            <li>MA English</li>
          </ul>
          <h2>Program Scope</h2>
          <p>The English program aims to develop students' proficiency in reading, writing, speaking, and critical thinking through an in-depth study of literature, language, and communication skills. It fosters an appreciation for diverse literary traditions and encourages analytical and creative expression, preparing students for a wide range of careers in research, analysis, and effective communication.</p>
          <h2>Learning Scope</h2>
          <p>The English Department encompasses the study of literature, language, and writing across various genres, periods, and cultures. It includes the development of critical thinking, analytical skills, and effective communication, both written and oral, alongside creative expression, media studies, and interdisciplinary approaches.</p>
          <h2>Career Progressions</h2>
          <p>Career progression for English graduates is versatile and wide-ranging, with opportunities in education, publishing, journalism, and creative writing. Graduates can also pursue careers in media, public relations, marketing, and communications. Advanced studies can lead to roles in academia, research, or specialised fields like law, content strategy, and digital media.</p>
          <h2>HOD Message</h2>
          <p>Our department is dedicated to fostering a rich academic environment that encourages critical inquiry, creative expression, and a deep appreciation for diverse literary traditions.</p>
          <p style={{ fontStyle: "italic", color: "#78716c" }}>— Dr. Divya U, Head of Department</p>
          <h2>Department highlights</h2>
          <ul>
            <li>Focus on literature, linguistics and critical thinking</li>
            <li>Language lab support for spoken and written communication skills</li>
            <li>Literary events, debates and creative writing initiatives</li>
            <li>Strong foundation for careers in teaching, media and civil services</li>
          </ul>
      </SubpageLayout>
      <section className="ic-content-section ic-vm-section">
        <div className="ic-vm-grid">
          <div className="ic-vm-card">
            <span className="ic-vm-eyebrow">Our Vision</span>
            <h3>Vision</h3>
            <p>To create a vibrant learning environment that empowers students with skills in English language and literature, fostering critical thinking, creativity, and global awareness.</p>
          </div>
          <div className="ic-vm-card">
            <span className="ic-vm-eyebrow">Our Mission</span>
            <h3>Mission</h3>
            <p>To provide a comprehensive education that develops analytical, communicative, and cultural competencies, preparing students for meaningful contributions in academic and professional settings.</p>
          </div>
        </div>
      </section>
    </>
  );
}
