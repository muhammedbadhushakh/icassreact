/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Downloads — Academics",
  description: "Academic forms, syllabi and reference documents for current students.",
  openGraph: { title: "Downloads — Academics — Ilahia College of Arts & Science", description: "Academic forms, syllabi and reference documents for current students." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Academics", "href": "/academics"}, {"label": "Downloads"}]}
        eyebrow="Academics @ Ilahia"
        title="Downloads"
        sub="Academic forms, syllabi and reference documents for current students."
      />
      <SubpageLayout group="Academics" current="/academics/downloads">
          <p>The Downloads section provides students with quick access to essential academic documents and forms required through the course of their studies at Ilahia College.</p>
          <h2>Commonly requested documents</h2>
          <ul>
            <li>Programme syllabi and scheme of examination</li>
            <li>Academic timetables and class schedules</li>
            <li>Fee structure and payment guidelines</li>
            <li>Scholarship and fee-concession application forms</li>
            <li>Bonafide / conduct certificate request forms</li>
            <li>Internal assessment and attendance rules</li>
          </ul>
          <p>For document copies not listed here, students may contact the respective department office or the College's administrative office during working hours.</p>
      </SubpageLayout>
    </>
  );
}
