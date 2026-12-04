/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";
import FacultySection from "@/components/FacultySection";

export const metadata: Metadata = {
  title: "Management Studies — Departments",
  description: "BBA (Hons) — developing future-ready business leaders through case-based, practical learning.",
  openGraph: { title: "Management Studies — Departments — Ilahia College of Arts & Science", description: "BBA (Hons) — developing future-ready business leaders through case-based, practical learning." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Departments", "href": "/departments"}, {"label": "Management Studies"}]}
        eyebrow="Our Departments"
        title="Management Studies"
        sub="BBA (Hons) — developing future-ready business leaders through case-based, practical learning."
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSElWK8xe0-WU7Ij1UUE_iBLenrouu6oVN5dOeBq0Flug&s=10"
      />
      <FacultySection dept="management-studies" />
      <SubpageLayout group="Departments" current="/departments/management-studies">
          <p>The Department of Management Studies focuses on developing analytical, leadership and decision-making skills in students through a curriculum grounded in real business scenarios, case studies and hands-on project work.</p>
          <h2>Programmes offered</h2>
          <ul>
            <li>BBA (Hons)</li>
          </ul>
          <h2>Program Scope</h2>
          <p>After completing a BBA degree, major career options include roles in marketing, operations management, human resources, and sales. BBA job opportunities in India are vast, as graduates can also pursue positions like marketing manager, financial analyst, HR executive, or sales manager.</p>
          <h2>Learning Scope</h2>
          <p>A Bachelor of Business Administration (BBA) degree provides students with a broad understanding of business principles, practices, and processes, preparing them for various roles in the corporate world. BBA graduates can pursue careers in management, finance, human resources, sales, IT management or e-commerce, and can also start their own businesses or further their education with programmes like an MBA.</p>
          <h2>Career Progressions</h2>
          <p>A BBA degree can open doors to a wide range of career paths, including marketing, finance, human resources, sales, business development, and entrepreneurship. Graduates can also pursue roles in consulting, project management, digital marketing, and become bank branch managers. Many BBA graduates choose to further their education by pursuing an MBA.</p>
          <h2>HOD Message</h2>
          <p>Welcome to the department of management studies at Ilahia college of Arts and Science. Our department has a strong focus on success. Our programs provide students with the practical skills and theoretical knowledge needed for future careers and higher educational opportunities. Our curriculum is designed to prepare students to become effective leaders of the future. Our faculty members are passionate professionals who are committed to teaching as first-priority and they give students the individual attention they need to excel and nurture their ideas.</p>
          <p style={{ fontStyle: "italic", color: "#78716c" }}>— Ms Sandhya Venugopal, Head of Department</p>
          <h2>Department highlights</h2>
          <ul>
            <li>Curriculum spanning marketing, HR, finance and operations management</li>
            <li>Case-study driven pedagogy and business simulations</li>
            <li>Recently inaugurated Department of Management Studies Association</li>
            <li>Guest sessions with industry professionals and entrepreneurs</li>
          </ul>
      </SubpageLayout>
      <section className="ic-content-section ic-vm-section">
        <div className="ic-vm-grid">
          <div className="ic-vm-card">
            <span className="ic-vm-eyebrow">Our Vision</span>
            <h3>Vision</h3>
            <p>To mould a team of world class professionals to par with international standards with global perspective.</p>
          </div>
          <div className="ic-vm-card">
            <span className="ic-vm-eyebrow">Our Mission</span>
            <h3>Mission</h3>
            <p>A thorough understanding of the key functional areas of business. To build up managerial skills. Providing need based education relevant to the dynamic socio economic environment. To build entrepreneurial capabilities in students.</p>
          </div>
        </div>
      </section>
    </>
  );
}
