/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";
import FacultySection from "@/components/FacultySection";

export const metadata: Metadata = {
  title: "Commerce — Departments",
  description: "B.Com (Hons) and M.Com programmes built around finance, taxation and modern accounting practice.",
  openGraph: { title: "Commerce — Departments — Ilahia College of Arts & Science", description: "B.Com (Hons) and M.Com programmes built around finance, taxation and modern accounting practice." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Departments", "href": "/departments"}, {"label": "Commerce"}]}
        eyebrow="Our Departments"
        title="Commerce"
        sub="B.Com (Hons) and M.Com programmes built around finance, taxation and modern accounting practice."
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlWgGEfUAzdeNYoK0j5DeMgRwd-ipvazgGW7j-_z58vg&s=10"
      />
      <FacultySection dept="commerce" />
      <SubpageLayout group="Departments" current="/departments/commerce">
          <p>The Department of Commerce trains students for careers in finance, accounting, taxation and business administration through a curriculum that blends classical commerce principles with contemporary practices in financial technology and compliance.</p>
          <h2>Programmes offered</h2>
          <ul>
            <li>B.Com (Hons)</li>
            <li>M.Com</li>
          </ul>
          <h2>Program Scope</h2>
          <p>Understanding the role and applicability of knowledge acquired in the context of society, environment and sustainable development sticking on to the ethics and values. Fostering ability to engage in life long learning, demonstrating empathetic social concern, contributing to the development of nation, by making sure of awareness gained on various issues.</p>
          <h2>Learning Scope</h2>
          <p>Facilitating students to pursue career in professional areas of commerce and management such as financial service, banking, accounting, consultancy, taxation, logistics etc.</p>
          <h2>Career Progressions</h2>
          <p>Year after year, career of commerce graduate more and more brighting. After the introduction of GST the demand for commerce graduate increased to a new height.</p>
          <h2>HOD Message</h2>
          <p>Ilahia college of arts and science started B. Com programme in 1999. At present it conducts three B. Com and one M. Com programmes. Students who successfully complete these programmes get enough opportunities in the job market. After the introduction of GST in India, the job opportunities of commerce students have multiplied and it is expected that the trend will be continued in the coming decades.</p>
          <p style={{ fontStyle: "italic", color: "#78716c" }}>— Mr. Rajeev K K, Head of Department</p>
          <h2>Department highlights</h2>
          <ul>
            <li>Strong grounding in accounting, taxation and financial management</li>
            <li>Practical exposure through Tally and computerised accounting training</li>
            <li>Active Department of Commerce Association organising seminars and events</li>
            <li>Preparation for competitive examinations in banking, finance and civil services</li>
          </ul>
      </SubpageLayout>
      <section className="ic-content-section ic-vm-section">
        <div className="ic-vm-grid">
          <div className="ic-vm-card">
            <span className="ic-vm-eyebrow">Our Vision</span>
            <h3>Vision</h3>
            <p>To transform the students to be competent to play a major role in financial, business and accounting matters so that they can support business community nationally and globally.</p>
          </div>
          <div className="ic-vm-card">
            <span className="ic-vm-eyebrow">Our Mission</span>
            <h3>Mission</h3>
            <p>To extent support to students to develop soft skill like faith in God, love for fellow being commitment to mature etc. which are integral part to be a perfect human being. To inspire, equip and empower students to achieve higher education in CA, ACCA, CMA and CS etc. which help them to succeed in dynamic and competent environment. Mould the students to be professionally competent so that they will get opportunities in 'blue-chip companies.</p>
          </div>
        </div>
      </section>
    </>
  );
}
