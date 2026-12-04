import { Fragment } from "react";
import Link from "next/link";

export type Crumb = { label: string; href?: string };

const GRADIENT = "linear-gradient(120deg, rgba(30,58,95,0.88) 0%, rgba(46,90,143,0.82) 100%)";

export function Breadcrumb({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <div className="ic-breadcrumb">
      {crumbs.map((c, i) => (
        <Fragment key={`${c.label}-${i}`}>
          {i > 0 && <span className="sep">/</span>}
          {c.href ? <Link href={c.href}>{c.label}</Link> : <span className="current">{c.label}</span>}
        </Fragment>
      ))}
    </div>
  );
}

type Props = {
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  sub?: string;
  /** Optional background photo, shown under a navy gradient. */
  image?: string;
};

export default function PageHero({ crumbs, eyebrow, title, sub, image }: Props) {
  return (
    <section
      className="ic-page-hero"
      style={image ? { backgroundImage: `${GRADIENT}, url('${image}')`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
    >
      <div className="ic-page-hero-inner">
        <Breadcrumb crumbs={crumbs} />
        {eyebrow && (
          <span
            style={{
              display: "inline-block",
              fontSize: "0.7rem",
              fontWeight: 700,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#5C7A00",
              marginBottom: 10,
            }}
          >
            {eyebrow}
          </span>
        )}
        <h1>{title}</h1>
        {sub && <p className="ic-hero-sub">{sub}</p>}
      </div>
    </section>
  );
}
