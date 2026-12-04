/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Code of Conduct — About",
  description: "Guidelines that uphold discipline, integrity and mutual respect across the Ilahia campus community.",
  openGraph: { title: "Code of Conduct — About — Ilahia College of Arts & Science", description: "Guidelines that uphold discipline, integrity and mutual respect across the Ilahia campus community." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "About", "href": "/about"}, {"label": "Code of Conduct"}]}
        eyebrow="About Ilahia"
        title="Code of Conduct"
        sub="Guidelines that uphold discipline, integrity and mutual respect across the Ilahia campus community."
      />
      <SubpageLayout group="About" current="/about/code-of-conduct">
          <p>Ilahia College expects every member of its community — students, faculty and staff — to conduct themselves with honesty, courtesy and responsibility, both on and off campus. The Code of Conduct exists to protect a safe, respectful and academically serious environment for all.</p>
          <h2>Key expectations</h2>
          <ul>
            <li>Maintain regularity and punctuality in attendance for classes and college activities.</li>
            <li>Uphold academic integrity — no plagiarism, impersonation or examination malpractice.</li>
            <li>Zero tolerance for ragging in any form, in line with UGC anti-ragging regulations.</li>
            <li>Dress modestly and appropriately as per institutional norms during college hours.</li>
            <li>Treat faculty, staff and fellow students with courtesy, regardless of background or opinion.</li>
            <li>Use of college property, labs and library resources responsibly and respectfully.</li>
            <li>Any violation is reviewed by the Discipline Committee, which may recommend counselling or disciplinary action.</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
