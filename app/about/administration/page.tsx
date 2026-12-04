/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Administration — About",
  description: "Meet the administrative offices that keep Ilahia College running smoothly every day.",
  openGraph: { title: "Administration — About — Ilahia College of Arts & Science", description: "Meet the administrative offices that keep Ilahia College running smoothly every day." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "About", "href": "/about"}, {"label": "Administration"}]}
        eyebrow="About Ilahia"
        title="Administration"
        sub="Meet the administrative offices that keep Ilahia College running smoothly every day."
        image="https://icas.ac.in/uploads/downloads/coverimages/administration.jpeg"
      />
      <SubpageLayout group="About" current="/about/administration">
          <p>The administrative wing of Ilahia College supports students and faculty through a range of dedicated offices, ensuring smooth academic operations, timely information and responsive student services.</p>
          <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", margin: "24px 0 32px" }}>
            <div style={{ textAlign: "center", width: "150px" }}>
              <img src="https://www.icas.ac.in/icas/staff/1731951774119_IMG_8020.JPG" alt="Mr. Anwar Muhammed, Administrative Officer" style={{ width: "150px", height: "150px", objectFit: "cover", borderRadius: "12px", boxShadow: "0 4px 14px rgba(0,0,0,0.12)" }} loading="lazy" />
              <p style={{ marginTop: "10px", fontWeight: "600", color: "#1e3a5f", fontSize: "0.9rem" }}>Mr. Anwar Muhammed</p>
              <p style={{ fontSize: "0.8rem", color: "#78716c" }}>Administrative Officer</p>
            </div>
            <div style={{ textAlign: "center", width: "150px" }}>
              <img src="https://www.icas.ac.in/icas/staff/1731952002561_female.jpg" alt="Ms. Zeenath P.K, Head Cashier" style={{ width: "150px", height: "150px", objectFit: "cover", borderRadius: "12px", boxShadow: "0 4px 14px rgba(0,0,0,0.12)" }} loading="lazy" />
              <p style={{ marginTop: "10px", fontWeight: "600", color: "#1e3a5f", fontSize: "0.9rem" }}>Ms. Zeenath P.K</p>
              <p style={{ fontSize: "0.8rem", color: "#78716c" }}>Head Cashier</p>
            </div>
            <div style={{ textAlign: "center", width: "150px" }}>
              <img src="https://www.icas.ac.in/icas/staff/1731952002561_female.jpg" alt="Ms. Sabana Mol K B, Sr. Asst" style={{ width: "150px", height: "150px", objectFit: "cover", borderRadius: "12px", boxShadow: "0 4px 14px rgba(0,0,0,0.12)" }} loading="lazy" />
              <p style={{ marginTop: "10px", fontWeight: "600", color: "#1e3a5f", fontSize: "0.9rem" }}>Ms. Sabana Mol K B</p>
              <p style={{ fontSize: "0.8rem", color: "#78716c" }}>Sr. Asst.</p>
            </div>
            <div style={{ textAlign: "center", width: "150px" }}>
              <img src="https://www.icas.ac.in/icas/staff/1731952002561_female.jpg" alt="Ms. Mumthas T.M, Head Accountant" style={{ width: "150px", height: "150px", objectFit: "cover", borderRadius: "12px", boxShadow: "0 4px 14px rgba(0,0,0,0.12)" }} loading="lazy" />
              <p style={{ marginTop: "10px", fontWeight: "600", color: "#1e3a5f", fontSize: "0.9rem" }}>Ms. Mumthas T.M</p>
              <p style={{ fontSize: "0.8rem", color: "#78716c" }}>Head Accountant</p>
            </div>
            <div style={{ textAlign: "center", width: "150px" }}>
              <img src="https://www.icas.ac.in/icas/staff/1731952002561_female.jpg" alt="Ms. Simiya C M, Junior Asst." style={{ width: "150px", height: "150px", objectFit: "cover", borderRadius: "12px", boxShadow: "0 4px 14px rgba(0,0,0,0.12)" }} loading="lazy" />
              <p style={{ marginTop: "10px", fontWeight: "600", color: "#1e3a5f", fontSize: "0.9rem" }}>Ms. Simiya C M</p>
              <p style={{ fontSize: "0.8rem", color: "#78716c" }}>Junior Asst.</p>
            </div>
            <div style={{ textAlign: "center", width: "150px" }}>
              <img src="https://www.icas.ac.in/icas/staff/1731952002561_female.jpg" alt="Ms. Pathumma V M, Junior Asst." style={{ width: "150px", height: "150px", objectFit: "cover", borderRadius: "12px", boxShadow: "0 4px 14px rgba(0,0,0,0.12)" }} loading="lazy" />
              <p style={{ marginTop: "10px", fontWeight: "600", color: "#1e3a5f", fontSize: "0.9rem" }}>Ms. Pathumma V M</p>
              <p style={{ fontSize: "0.8rem", color: "#78716c" }}>Junior Asst.</p>
            </div>
            <div style={{ textAlign: "center", width: "150px" }}>
              <img src="https://www.icas.ac.in/icas/staff/1731952002561_female.jpg" alt="Ms. Arisa P A, Junior Asst." style={{ width: "150px", height: "150px", objectFit: "cover", borderRadius: "12px", boxShadow: "0 4px 14px rgba(0,0,0,0.12)" }} loading="lazy" />
              <p style={{ marginTop: "10px", fontWeight: "600", color: "#1e3a5f", fontSize: "0.9rem" }}>Ms. Arisa P A</p>
              <p style={{ fontSize: "0.8rem", color: "#78716c" }}>Junior Asst.</p>
            </div>
          </div>
          <h2>Key administrative offices</h2>
          <ul>
            <li>Office of the Principal — overall academic and institutional leadership.</li>
            <li>Office of the Vice Principal — supports academic coordination across departments.</li>
            <li>Administrative Officer — manages college operations, records and compliance.</li>
            <li>Examination Cell — coordinates internal and university examinations.</li>
            <li>Admission Cell — handles UG/PG admissions and student enrolment.</li>
            <li>Accounts Office — manages fee collection, scholarships and financial records.</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
