/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Vision and Mission — About",
  description: "Shaping confident, capable and socially responsible individuals through holistic higher education.",
  openGraph: { title: "Vision and Mission — About — Ilahia College of Arts & Science", description: "Shaping confident, capable and socially responsible individuals through holistic higher education." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "About", "href": "/about"}, {"label": "Vision and Mission"}]}
        eyebrow="About Ilahia"
        title="Vision and Mission"
        sub="Shaping confident, capable and socially responsible individuals through holistic higher education."
        image="https://icas.ac.in/uploads/downloads/coverimages/vision.jpeg"
      />
      <SubpageLayout group="About" current="/about/vision-and-mission">
          <h2>Our Vision</h2>
          <p>To be a centre of academic excellence that nurtures knowledge, character and skill, empowering students to emerge as responsible citizens and confident professionals capable of contributing meaningfully to society.</p>
          <h2>Our Mission</h2>
          <ul>
            <li>Deliver quality, industry-relevant education across arts, science, commerce and management disciplines.</li>
            <li>Foster critical thinking, research temperament and lifelong learning among students.</li>
            <li>Provide an inclusive, supportive campus environment for learners of all backgrounds.</li>
            <li>Build strong industry and community linkages to enhance employability and social engagement.</li>
            <li>Promote ethical values, discipline and a spirit of service alongside academic achievement.</li>
            <li>Continuously strengthen infrastructure, faculty expertise and quality assurance processes.</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
