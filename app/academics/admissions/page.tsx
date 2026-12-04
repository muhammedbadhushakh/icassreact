/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Admissions — Academics",
  description: "A simple, merit-based admission process for UG and PG programmes at Ilahia College.",
  openGraph: { title: "Admissions — Academics — Ilahia College of Arts & Science", description: "A simple, merit-based admission process for UG and PG programmes at Ilahia College." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Academics", "href": "/academics"}, {"label": "Admissions"}]}
        eyebrow="Academics @ Ilahia"
        title="Admissions"
        sub="A simple, merit-based admission process for UG and PG programmes at Ilahia College."
      />
      <SubpageLayout group="Academics" current="/academics/admissions">
          <p>Admissions to Ilahia College's undergraduate and postgraduate programmes are conducted on the basis of merit, following Mahatma Gandhi University norms and eligibility criteria for each programme.</p>
          <h2>Admission process</h2>
          <ul>
            <li>Check eligibility criteria for your chosen UG/PG programme.</li>
            <li>Submit the online application through the College admissions portal.</li>
            <li>Provisional merit list is published based on qualifying marks.</li>
            <li>Document verification at the College campus on the notified date.</li>
            <li>Confirm admission by paying the prescribed fees.</li>
            <li>Orientation and Induction Programme for newly admitted students.</li>
          </ul>
          <p>For programme-specific eligibility and current-year deadlines, contact the Admission Cell or refer to the Admission 2026 announcement on the homepage.</p>
      </SubpageLayout>
    </>
  );
}
