/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";
import FacultySection from "@/components/FacultySection";

export const metadata: Metadata = {
  title: "Library Science — Departments",
  description: "B.Lib.I.Sc — preparing skilled information professionals for the digital age.",
  openGraph: { title: "Library Science — Departments — Ilahia College of Arts & Science", description: "B.Lib.I.Sc — preparing skilled information professionals for the digital age." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Departments", "href": "/departments"}, {"label": "Library Science"}]}
        eyebrow="Our Departments"
        title="Library Science"
        sub="B.Lib.I.Sc — preparing skilled information professionals for the digital age."
      />
      <FacultySection dept="library-science" />
      <SubpageLayout group="Departments" current="/departments/library-science">
          <p>The Department of Library Science trains students to manage information resources effectively, combining traditional library science principles with modern information and digital-resource management skills.</p>
          <h2>Programmes offered</h2>
          <ul>
            <li>B.Lib.I.Sc</li>
          </ul>
          <h2>Department highlights</h2>
          <ul>
            <li>Hands-on training using the College's own library systems and OPAC</li>
            <li>Coverage of cataloguing, classification and digital archiving</li>
            <li>Practical exposure to academic, public and special libraries</li>
            <li>Career pathways into academic, corporate and public library services</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
