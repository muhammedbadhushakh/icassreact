/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "UG/PG Programs — Academics",
  description: "18+ undergraduate and postgraduate programmes across science, commerce, arts and management.",
  openGraph: { title: "UG/PG Programs — Academics — Ilahia College of Arts & Science", description: "18+ undergraduate and postgraduate programmes across science, commerce, arts and management." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Academics", "href": "/academics"}, {"label": "UG/PG Programs"}]}
        eyebrow="Academics @ Ilahia"
        title="UG/PG Programs"
        sub="18+ undergraduate and postgraduate programmes across science, commerce, arts and management."
      />
      <SubpageLayout group="Academics" current="/academics/ug-pg-programs">
          <p>Ilahia College offers a wide spread of undergraduate and postgraduate programmes designed around industry relevance and skill-based learning, delivered by experienced faculty across ten academic departments.</p>
          <h2>Undergraduate Programmes</h2>
          <ul>
            <li>BCA (Hons) — Computer Science</li>
            <li>BSc Cyber Forensic — Computer Science</li>
            <li>B.Com (Hons) — Commerce</li>
            <li>BBA (Hons) — Management Studies</li>
            <li>BA English — English</li>
            <li>BA Economics — Economics</li>
            <li>BSc Psychology — Psychology</li>
            <li>B.Lib.I.Sc — Library Science</li>
          </ul>
          <h2>Postgraduate Programmes</h2>
          <ul>
            <li>MSc Computer Science</li>
            <li>M.Com</li>
            <li>MA English</li>
            <li>MSc Psychology</li>
            <li>MSW (Master of Social Work)</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
