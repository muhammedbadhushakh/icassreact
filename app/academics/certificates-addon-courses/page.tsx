/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Certificates & Add on Courses — Academics",
  description: "Value-added and certificate courses to build practical, job-ready skills alongside your degree.",
  openGraph: { title: "Certificates & Add on Courses — Academics — Ilahia College of Arts & Science", description: "Value-added and certificate courses to build practical, job-ready skills alongside your degree." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Academics", "href": "/academics"}, {"label": "Certificates & Add on Courses"}]}
        eyebrow="Academics @ Ilahia"
        title="Certificates & Add on Courses"
        sub="Value-added and certificate courses to build practical, job-ready skills alongside your degree."
      />
      <SubpageLayout group="Academics" current="/academics/certificates-addon-courses">
          <p>In addition to the core curriculum, Ilahia College offers a range of certificate and add-on courses designed to strengthen students' employability and practical skill sets.</p>
          <h2>Courses on offer</h2>
          <ul>
            <li>Spoken English & Communicative Skills</li>
            <li>Soft Skills & Personality Development</li>
            <li>Tally & Computerised Accounting</li>
            <li>Digital Marketing Fundamentals</li>
            <li>Basic Yoga & Wellness</li>
            <li>Tools for Data Analysis (department-specific add-ons)</li>
          </ul>
          <p>These courses are conducted alongside regular semesters and are open to students across departments, subject to seat availability.</p>
      </SubpageLayout>
    </>
  );
}
