/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Feedbacks — IQAC",
  description: "Structured feedback from students, parents, alumni and employers shapes continuous improvement.",
  openGraph: { title: "Feedbacks — IQAC — Ilahia College of Arts & Science", description: "Structured feedback from students, parents, alumni and employers shapes continuous improvement." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "IQAC", "href": "/iqac"}, {"label": "Feedbacks"}]}
        eyebrow="Internal Quality Assurance Cell"
        title="Feedbacks"
        sub="Structured feedback from students, parents, alumni and employers shapes continuous improvement."
      />
      <SubpageLayout group="IQAC" current="/iqac/feedbacks">
          <p>IQAC coordinates a structured feedback process that gathers input from every key stakeholder group, using the findings to inform curriculum updates, teaching improvements and campus facility enhancements.</p>
          <h2>Feedback sources</h2>
          <ul>
            <li>Student feedback on courses, teaching and facilities</li>
            <li>Parent feedback on communication and student support</li>
            <li>Alumni feedback on curriculum relevance and career outcomes</li>
            <li>Employer feedback on graduate readiness and skill gaps</li>
          </ul>
          <p>Feedback data is analysed each academic year, with an action plan presented to the Governing Council and departmental committees.</p>
      </SubpageLayout>
    </>
  );
}
