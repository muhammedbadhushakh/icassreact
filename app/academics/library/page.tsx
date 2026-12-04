/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Library — Academics",
  description: "Academic support services that extend the classroom — from e-journals to plagiarism checks.",
  openGraph: { title: "Library — Academics — Ilahia College of Arts & Science", description: "Academic support services that extend the classroom — from e-journals to plagiarism checks." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Academics", "href": "/academics"}, {"label": "Library"}]}
        eyebrow="Academics @ Ilahia"
        title="Library"
        sub="Academic support services that extend the classroom — from e-journals to plagiarism checks."
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwF9wKoJdmJV-jGLDeIMTprWr5rkd3s0B-L_UXg3dYdA&s=10"
      />
      <SubpageLayout group="Academics" current="/academics/library">
          <p>Beyond its physical reading spaces, the Ilahia College Library supports academic work directly through a range of digital and research services available to students and faculty.</p>
          <h2>Academic support services</h2>
          <ul>
            <li>Online Public Access Catalogue (OPAC) for searching the library collection</li>
            <li>Access to N-LIST / INFLIBNET e-journals and e-books</li>
            <li>Reference and research assistance for project and dissertation work</li>
            <li>Plagiarism-checking support for research submissions</li>
            <li>Reading lists and recommended texts curated per department</li>
            <li>Inter-library access support for advanced research needs</li>
          </ul>
          <p>For details on the physical library facility, seating and timings, see the Library page under Resources.</p>
      </SubpageLayout>
    </>
  );
}
