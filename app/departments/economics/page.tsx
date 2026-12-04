/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";
import FacultySection from "@/components/FacultySection";

export const metadata: Metadata = {
  title: "Economics — Departments",
  description: "BA Economics — understanding markets, policy and development through theory and applied research.",
  openGraph: { title: "Economics — Departments — Ilahia College of Arts & Science", description: "BA Economics — understanding markets, policy and development through theory and applied research." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Departments", "href": "/departments"}, {"label": "Economics"}]}
        eyebrow="Our Departments"
        title="Economics"
        sub="BA Economics — understanding markets, policy and development through theory and applied research."
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpUgeJXyGEe78H6cvCMp8cTfeFPo1q9s02a9MgUFR1rw&s=10"
      />
      <FacultySection dept="economics" />
      <SubpageLayout group="Departments" current="/departments/economics">
          <p>The Department of Economics equips students with analytical tools to understand markets, public policy and development issues, combining classroom theory with applied research and data analysis.</p>
          <h2>Programmes offered</h2>
          <ul>
            <li>BA Economics</li>
          </ul>
          <h2>Program Scope</h2>
          <p>The program scope of economics encompasses the analysis of how resources are allocated, how markets function and how economic policies impact individuals and societies, with the aim of understanding and addressing economic challenges and improving overall economic well being.</p>
          <h2>Learning Scope</h2>
          <p>The learning scope of economics covers how people make choices about resources, how markets work and how policies affect the economy.</p>
          <h2>Career Progressions</h2>
          <p>Public Sector and Civil Services, corporate sector, international organizations like World Bank, IMF, UN and NGOs, teaching at universities and colleges, research on pressing economic issues, and careers as Economic Analyst, Financial Analyst, Policy Advisor, Business Consultant, or Entrepreneur.</p>
          <h2>HOD Message</h2>
          <p>Through your journey in economics, you will gain the skill to think critically, analyze complex problems and offer solutions that can impact communities, business and governments. The knowledge you acquire will be a powerful tool in shaping your future career and contributing meaningfully to society.</p>
          <p style={{ fontStyle: "italic", color: "#78716c" }}>— Ms. Bijina Chandran, Head of Department</p>
          <h2>Department highlights</h2>
          <ul>
            <li>Strong foundation in micro and macroeconomic theory</li>
            <li>Emphasis on applied economics, statistics and research methods</li>
            <li>Preparation for careers in banking, public policy, research and civil services</li>
            <li>Seminars on contemporary economic issues and policy debates</li>
          </ul>
      </SubpageLayout>
      <section className="ic-content-section ic-vm-section">
        <div className="ic-vm-grid">
          <div className="ic-vm-card">
            <span className="ic-vm-eyebrow">Our Vision</span>
            <h3>Vision</h3>
            <p>To provide a foundation for lifelong learning, encouraging continuous education, adaptability and the pursuit of further knowledge in economics and related fields.</p>
          </div>
          <div className="ic-vm-card">
            <span className="ic-vm-eyebrow">Our Mission</span>
            <h3>Mission</h3>
            <p>To create opportunities for professional development and mentorship, ensuring graduates are equipped for successful careers in academia, industry or government.</p>
          </div>
        </div>
      </section>
    </>
  );
}
