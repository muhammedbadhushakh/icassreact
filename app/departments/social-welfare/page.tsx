/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";
import FacultySection from "@/components/FacultySection";

export const metadata: Metadata = {
  title: "Social Welfare — Departments",
  description: "MSW — committed to community development, social justice and grassroots-level fieldwork.",
  openGraph: { title: "Social Welfare — Departments — Ilahia College of Arts & Science", description: "MSW — committed to community development, social justice and grassroots-level fieldwork." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Departments", "href": "/departments"}, {"label": "Social Welfare"}]}
        eyebrow="Our Departments"
        title="Social Welfare"
        sub="MSW — committed to community development, social justice and grassroots-level fieldwork."
      />
      <FacultySection dept="social-welfare" />
      <SubpageLayout group="Departments" current="/departments/social-welfare">
          <p>The Department of Social Welfare offers the Master of Social Work (MSW) programme, training students to work directly with communities on issues of welfare, development and social justice through rigorous fieldwork and applied learning.</p>
          <h2>Programmes offered</h2>
          <ul>
            <li>MSW (Master of Social Work)</li>
          </ul>
          <h2>Department highlights</h2>
          <ul>
            <li>Extensive fieldwork placements with NGOs and community organisations</li>
            <li>Training in both medical/psychiatric and community social work methods</li>
            <li>Strong emphasis on ethics, empathy and grassroots engagement</li>
            <li>Career pathways into NGOs, government welfare schemes, HR and counselling roles</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
