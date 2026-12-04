import Link from "next/link";
import { Breadcrumb } from "./PageHero";
import { BriefcaseIcon, BuildingIcon, ChatIcon, CompassIcon, GradCapIcon, TargetIcon, UserIcon } from "./Icons";
import { departments, type Faculty, facultyAlt } from "@/lib/faculty";

export default function FacultyProfile({ person }: { person: Faculty }) {
  const dept = departments[person.dept];
  const deptHref = `/departments/${person.dept}`;
  const focus = [
    { icon: <TargetIcon />, label: "Teaching & Mentorship" },
    { icon: <ChatIcon />, label: "Academic Guidance" },
    { icon: <GradCapIcon />, label: "Departmental Activities" },
  ];
  const facts = [
    { icon: <BriefcaseIcon />, label: "Designation", value: person.role },
    { icon: <BuildingIcon />, label: "Department", value: dept.fullName },
    { icon: <GradCapIcon />, label: "Institution", value: "Ilahia College of Arts & Science" },
  ];

  return (
    <>
      <section
        className="ic-page-hero ic-faculty-hero"
        style={{
          backgroundImage: "linear-gradient(120deg, rgba(30,58,95,0.95) 0%, rgba(46,90,143,0.9) 100%)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="ic-page-hero-inner">
          <Breadcrumb
            crumbs={[
              { label: "Home", href: "/" },
              { label: "Departments", href: "/departments" },
              { label: dept.label, href: deptHref },
              { label: person.name },
            ]}
          />
          <div className="ic-faculty-hero-row">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={person.photo} alt={facultyAlt(person)} className="ic-faculty-avatar" />
            <div className="ic-faculty-hero-info">
              <span className="ic-faculty-eyebrow-light">Faculty Profile</span>
              <h1>{person.name}</h1>
              <div className="ic-faculty-badges">
                <span className="ic-faculty-badge">
                  <BriefcaseIcon />
                  {person.role}
                </span>
                <span className="ic-faculty-badge">
                  <BuildingIcon />
                  {dept.fullName}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ic-content-section">
        <div className="ic-content-grid">
          <div>
            <div className="ic-info-card">
              <h2>
                <UserIcon />
                About
              </h2>
              <p>
                Detailed profile information for {person.name} — including qualifications, areas of specialisation, publications and experience — will be
                added here soon. For immediate queries, please reach out to the {dept.fullName} directly.
              </p>
            </div>
            <div className="ic-info-card">
              <h2>
                <CompassIcon />
                Areas of Focus
              </h2>
              <div className="ic-focus-grid">
                {focus.map((f) => (
                  <div key={f.label} className="ic-focus-item">
                    {f.icon}
                    <span>{f.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="ic-info-card">
              <h2>
                <BuildingIcon />
                Department
              </h2>
              <p>
                {person.name} is a valued member of the {dept.fullName} at Ilahia College of Arts &amp; Science, contributing to teaching, mentorship and
                departmental activities.
              </p>
            </div>
          </div>
          <div>
            <div className="ic-info-card">
              <h3 className="ic-facts-title">Quick Facts</h3>
              <ul className="ic-facts-list">
                {facts.map((f) => (
                  <li key={f.label}>
                    <span className="ic-facts-icon">{f.icon}</span>
                    <span>
                      <span className="ic-facts-label">{f.label}</span>
                      <span className="ic-facts-value">{f.value}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="ic-cta-card">
              <h3>Back to Department</h3>
              <p>View all faculty and programmes in the {dept.label} department.</p>
              <Link href={deptHref}>{dept.label} Overview</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
