/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Publications — Innovation",
  description: "Showcasing the research output of Ilahia College's faculty and students.",
  openGraph: { title: "Publications — Innovation — Ilahia College of Arts & Science", description: "Showcasing the research output of Ilahia College's faculty and students." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Innovation", "href": "/innovation"}, {"label": "Publications"}]}
        eyebrow="Innovation @ Ilahia"
        title="Publications"
        sub="Showcasing the research output of Ilahia College's faculty and students."
      />
      <SubpageLayout group="Innovation" current="/innovation/publications">
          <p>Faculty and students across Ilahia College's departments contribute to academic research, with publications spanning journals, conference papers and edited volumes across disciplines including Computer Science, Commerce, Psychology and Social Work.</p>
          <h2>Publication activity includes</h2>
          <ul>
            <li>Peer-reviewed journal articles by faculty across departments</li>
            <li>Conference papers presented at national and regional seminars</li>
            <li>Student research papers arising from final-year and postgraduate projects</li>
            <li>Departmental newsletters and academic write-ups</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
