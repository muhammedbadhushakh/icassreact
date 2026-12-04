/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Best Practices — IQAC",
  description: "Two institutional practices that reflect Ilahia College's approach to student-centred education.",
  openGraph: { title: "Best Practices — IQAC — Ilahia College of Arts & Science", description: "Two institutional practices that reflect Ilahia College's approach to student-centred education." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "IQAC", "href": "/iqac"}, {"label": "Best Practices"}]}
        eyebrow="Internal Quality Assurance Cell"
        title="Best Practices"
        sub="Two institutional practices that reflect Ilahia College's approach to student-centred education."
      />
      <SubpageLayout group="IQAC" current="/iqac/best-practices">
          <p>As part of its NAAC submission, Ilahia College documents institutional best practices that have measurably contributed to student outcomes and campus quality.</p>
          <h2>Best Practice 1 — Mentor-Mentee System</h2>
          <p>Every student is assigned a faculty mentor who tracks academic progress, offers guidance on coursework and career planning, and serves as a first point of contact for personal or academic difficulties.</p>
          <h2>Best Practice 2 — Green & Community-Connected Campus</h2>
          <p>The College actively promotes environmental responsibility through its hillock campus setting, paired with structured community engagement through the Department of Social Welfare's fieldwork placements.</p>
      </SubpageLayout>
    </>
  );
}
