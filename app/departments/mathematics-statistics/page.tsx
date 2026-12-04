/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";
import FacultySection from "@/components/FacultySection";

export const metadata: Metadata = {
  title: "Mathematics & Statistics — Departments",
  description: "Building strong quantitative and analytical foundations that support programmes across the College.",
  openGraph: { title: "Mathematics & Statistics — Departments — Ilahia College of Arts & Science", description: "Building strong quantitative and analytical foundations that support programmes across the College." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Departments", "href": "/departments"}, {"label": "Mathematics & Statistics"}]}
        eyebrow="Our Departments"
        title="Mathematics & Statistics"
        sub="Building strong quantitative and analytical foundations that support programmes across the College."
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnBFJaFi38H6Mq4dY_-mGq3qLpmHYJWRbMiITVwkSjiQ&s=10"
      />
      <FacultySection dept="mathematics-statistics" />
      <SubpageLayout group="Departments" current="/departments/mathematics-statistics">
          <p>The Department of Mathematics & Statistics provides essential quantitative training that underpins programmes across Science, Commerce and Management, with a growing focus on data analysis and statistical tools used in research and industry.</p>
          <h2>HOD Message</h2>
          <p>Welcome to the Mathematics and Statistics Department at Ilahia College Arts and Science. Mathematics is often referred to as the “language of the universe”, and our department is committed to developing a deep understanding of mathematics through innovative teaching. We aim to equip our students with a strong mathematical foundation, with a team of dedicated faculty providing a supportive environment to excel in both academics and future careers.</p>
          <p style={{ fontStyle: "italic", color: "#78716c" }}>— Ms. Bindu S, Head of Department</p>
          <h2>Department highlights</h2>
          <ul>
            <li>Core mathematics and statistics papers supporting multiple UG/PG programmes</li>
            <li>Applied statistics training relevant to Commerce, Psychology and Economics students</li>
            <li>Introductory data analysis and statistical software exposure</li>
            <li>Support for project work requiring quantitative and statistical methods</li>
          </ul>
      </SubpageLayout>
      <section className="ic-content-section ic-vm-section">
        <div className="ic-vm-grid">
          <div className="ic-vm-card">
            <span className="ic-vm-eyebrow">Our Vision</span>
            <h3>Vision</h3>
            <p>To be a leading department in mathematical and statistical education and research, making a positive impact on society, enriching the enhancement of knowledge and addressing real world problems.</p>
          </div>
          <div className="ic-vm-card">
            <span className="ic-vm-eyebrow">Our Mission</span>
            <h3>Mission</h3>
            <p>Educate students with strong mathematical and statistical skills. Conduct innovative research that solves real-world problems. Collaborate across disciplines for impactful solutions. Promote the importance of mathematics and statistics in the community.</p>
          </div>
        </div>
      </section>
    </>
  );
}
