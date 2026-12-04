/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";
import FacultySection from "@/components/FacultySection";

export const metadata: Metadata = {
  title: "Language — Departments",
  description: "Language courses that strengthen communication skills across Malayalam, Hindi and other languages.",
  openGraph: { title: "Language — Departments — Ilahia College of Arts & Science", description: "Language courses that strengthen communication skills across Malayalam, Hindi and other languages." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Departments", "href": "/departments"}, {"label": "Language"}]}
        eyebrow="Our Departments"
        title="Language"
        sub="Language courses that strengthen communication skills across Malayalam, Hindi and other languages."
        image="https://icas.ac.in/icas/department_cover/1727415095442_language.png"
      />
      <FacultySection dept="language" />
      <SubpageLayout group="Departments" current="/departments/language">
          <p>The Department of Language offers foundational and elective language courses that complement the College's core programmes, helping students build strong reading, writing and communication skills in multiple languages.</p>
          <h2>Department highlights</h2>
          <ul>
            <li>Second-language papers offered as part of UG programme requirements</li>
            <li>Language lab facility for pronunciation and communication practice</li>
            <li>Focus on functional grammar, comprehension and written expression</li>
            <li>Cultural and literary activities that celebrate linguistic diversity on campus</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
