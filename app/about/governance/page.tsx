/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Governance — About",
  description: "A collaborative governance structure that brings together the Trust, academic leadership and staff.",
  openGraph: { title: "Governance — About — Ilahia College of Arts & Science", description: "A collaborative governance structure that brings together the Trust, academic leadership and staff." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "About", "href": "/about"}, {"label": "Governance"}]}
        eyebrow="About Ilahia"
        title="Governance"
        sub="A collaborative governance structure that brings together the Trust, academic leadership and staff."
        image="https://icas.ac.in/uploads/downloads/coverimages/governance.jpeg"
      />
      <SubpageLayout group="About" current="/about/governance">
          <p>Ilahia College operates under the overall stewardship of Ilahia Trust, with day-to-day academic and administrative governance vested in the College's own leadership structures, in accordance with Mahatma Gandhi University statutes.</p>
          <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", margin: "24px 0 32px" }}>
            <div style={{ textAlign: "center", width: "160px" }}>
              <img src="https://www.icas.ac.in/icas/desk/1779694984590_PHOTO-2026-05-15-23-36-11.jpg" alt="Dr. Jaison P Jacob, Principal" style={{ width: "160px", height: "160px", objectFit: "cover", borderRadius: "12px", boxShadow: "0 4px 14px rgba(0,0,0,0.12)" }} loading="lazy" />
              <p style={{ marginTop: "10px", fontWeight: "600", color: "#1e3a5f", fontSize: "0.9rem" }}>Dr. Jaison P Jacob</p>
              <p style={{ fontSize: "0.8rem", color: "#78716c" }}>Principal</p>
            </div>
            <div style={{ textAlign: "center", width: "160px" }}>
              <img src="https://icas.ac.in/icas/desk/1725810374121_IMG_4491.png" alt="P A Muhammed Aslam, Chairman" style={{ width: "160px", height: "160px", objectFit: "cover", borderRadius: "12px", boxShadow: "0 4px 14px rgba(0,0,0,0.12)", background: "#f5f5f4" }} loading="lazy" />
              <p style={{ marginTop: "10px", fontWeight: "600", color: "#1e3a5f", fontSize: "0.9rem" }}>P A Muhammed Aslam</p>
              <p style={{ fontSize: "0.8rem", color: "#78716c" }}>Chairman</p>
            </div>
            <div style={{ textAlign: "center", width: "160px" }}>
              <img src="https://icas.ac.in/icas/desk/1725810156525_IMG_4497.png" alt="C P Muhammed, Manager" style={{ width: "160px", height: "160px", objectFit: "cover", borderRadius: "12px", boxShadow: "0 4px 14px rgba(0,0,0,0.12)", background: "#f5f5f4" }} loading="lazy" />
              <p style={{ marginTop: "10px", fontWeight: "600", color: "#1e3a5f", fontSize: "0.9rem" }}>C P Muhammed</p>
              <p style={{ fontSize: "0.8rem", color: "#78716c" }}>Manager</p>
            </div>
          </div>
          <h2>Governance structure</h2>
          <ul>
            <li>Ilahia Trust — the managing body responsible for overall institutional policy and resources.</li>
            <li>Governing Council — oversees academic planning, finances and long-term strategy.</li>
            <li>Principal — chief academic and administrative head of the College.</li>
            <li>IQAC (Internal Quality Assurance Cell) — drives quality initiatives and continuous improvement.</li>
            <li>Staff Council — represents faculty and staff interests in institutional decision-making.</li>
            <li>Departmental Committees — manage curriculum delivery, activities and student mentoring within each department.</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
