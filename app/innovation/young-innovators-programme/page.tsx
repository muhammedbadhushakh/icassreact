/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Young Innovators Programme — Innovation",
  description: "A dedicated track for students to turn early-stage ideas into working prototypes.",
  openGraph: { title: "Young Innovators Programme — Innovation — Ilahia College of Arts & Science", description: "A dedicated track for students to turn early-stage ideas into working prototypes." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Innovation", "href": "/innovation"}, {"label": "Young Innovators Programme"}]}
        eyebrow="Innovation @ Ilahia"
        title="Young Innovators Programme"
        sub="A dedicated track for students to turn early-stage ideas into working prototypes."
      />
      <SubpageLayout group="Innovation" current="/innovation/young-innovators-programme">
          <p>The Young Innovators Programme (YIP) gives students structured support to take their ideas from concept to prototype, combining mentorship, resources and exposure to the broader innovation ecosystem.</p>
          <h2>Programme highlights</h2>
          <ul>
            <li>Mentoring for student-led innovation and project ideas</li>
            <li>Support in developing early-stage prototypes</li>
            <li>Opportunities to showcase projects at college and inter-college events</li>
            <li>Pathway into the College's broader Innovation & Entrepreneurship initiatives</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
