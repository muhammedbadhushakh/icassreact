/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Calendar & Handbook — Academics",
  description: "Academic calendar and the student handbook — your year-at-a-glance and rulebook in one place.",
  openGraph: { title: "Calendar & Handbook — Academics — Ilahia College of Arts & Science", description: "Academic calendar and the student handbook — your year-at-a-glance and rulebook in one place." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Academics", "href": "/academics"}, {"label": "Calendar & Handbook"}]}
        eyebrow="Academics @ Ilahia"
        title="Calendar & Handbook"
        sub="Academic calendar and the student handbook — your year-at-a-glance and rulebook in one place."
      />
      <SubpageLayout group="Academics" current="/academics/calendar-handbook">
          <p>The Academic Calendar sets out semester dates, examination schedules and vacation periods for each academic year, while the Student Handbook consolidates the rules, facilities and support services every student should know.</p>
          <h2>Academic Calendar covers</h2>
          <ul>
            <li>Odd and even semester start and end dates</li>
            <li>Internal assessment and university examination schedules</li>
            <li>Public holidays and vacation periods</li>
            <li>Key events — Induction, Sports Meet, College Day, Arts Day</li>
          </ul>
          <h2>Student Handbook covers</h2>
          <ul>
            <li>Code of Conduct and attendance rules</li>
            <li>Grading and evaluation pattern</li>
            <li>Facilities available — library, labs, hostel, transport</li>
            <li>Grievance redressal and support services</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
