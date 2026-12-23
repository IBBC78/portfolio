import Link from "next/link";
import { Experience } from "@/components/annotations";
import { Signal } from "@/components/signal";
import { Preview } from "@/components/diagrams";
import { profile } from "@/content/profile";
import { projects } from "@/content/work";

export const metadata = { alternates: { canonical: "/" } };

function Introduction() {
  const { firstName, familyName, studies, work, resume, city } = profile;
  return (
    <header className="hero columns">
      <h1>
        {firstName}
        <br />
        {familyName}
      </h1>
      <Signal />
      <p className="lead">
        I build APIs and visualisations for music analytics. At{" "}
        <span className="whitespace-nowrap">{studies.school}</span> in {city}, I study computer science
        engineering with a focus on data science and AI.
      </p>
      <p className="meta">
        {work.role} apprentice at{" "}
        <a className="whitespace-nowrap" href="#experience">
          {work.company}
        </a>{" "}
        since {work.since}.<br />
        Graduating in {studies.graduation}.
        {resume && (
          <>
            {" "}
            <a href={resume}>Résumé (PDF)</a>
          </>
        )}
      </p>
    </header>
  );
}

function Projects() {
  return (
    <section className="chapter" id="projects">
      <div className="columns project-heading">
        <h2>Projects</h2>
        <p className="meta">Group work at {profile.studies.school}</p>
      </div>
      {projects.map(({ slug, name, category, period, summary }) => (
        <Link className="project columns" key={slug} href={`/work/${slug}`}>
          <p className="meta">
            {category}
            <span className="period">{period}</span>
          </p>
          <div className="project-copy">
            <h3>
              {name}
              <span aria-hidden="true"> ↗</span>
            </h3>
            <p>{summary}</p>
          </div>
          <Preview slug={slug} />
        </Link>
      ))}
    </section>
  );
}

function Education() {
  const { studies, skills } = profile;
  return (
    <section id="studies" className="chapter columns">
      <div className="label">
        <h2>Studies</h2>
        <p>
          {studies.start}–{studies.graduation}
          <br />
          {studies.school}
          <br />
          {studies.university}
        </p>
      </div>
      <div className="prose-copy">
        <h3>{studies.degree}</h3>
        <p>My focus is {studies.focus}.</p>
        <ul>
          {studies.courses.map((course) => (
            <li key={course}>{course}</li>
          ))}
        </ul>
      </div>
      <aside className="notes" aria-label="Technical skills">
        {Object.entries(skills).map(([area, list]) => (
          <p key={area}>
            <strong>{area}.</strong> {list}
          </p>
        ))}
      </aside>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Introduction />
      <Experience />
      <Projects />
      <Education />
    </>
  );
}
