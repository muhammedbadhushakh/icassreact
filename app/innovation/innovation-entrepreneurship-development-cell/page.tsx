/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Innovation & Entrepreneurship Development Cell — Innovation",
  description: "Supporting the next generation of student entrepreneurs with training, mentoring and incubation guidance.",
  openGraph: { title: "Innovation & Entrepreneurship Development Cell — Innovation — Ilahia College of Arts & Science", description: "Supporting the next generation of student entrepreneurs with training, mentoring and incubation guidance." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Innovation", "href": "/innovation"}, {"label": "Innovation & Entrepreneurship Development Cell"}]}
        eyebrow="Innovation @ Ilahia"
        title="Innovation & Entrepreneurship Development Cell"
        sub="Supporting the next generation of student entrepreneurs with training, mentoring and incubation guidance."
      />
      <SubpageLayout group="Innovation" current="/innovation/innovation-entrepreneurship-development-cell">
          <p>The Innovation & Entrepreneurship Development Cell (IEDC) works to build entrepreneurial thinking among Ilahia College students, offering training, mentorship and exposure to the startup ecosystem.</p>
          <h2>What the IEDC offers</h2>
          <ul>
            <li>Entrepreneurship awareness workshops and bootcamps</li>
            <li>Mentoring for students exploring startup ideas</li>
            <li>Guidance on business planning, funding routes and incubation support</li>
            <li>Coordination with the IPR Cell and Institution's Innovation Council on student ventures</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
