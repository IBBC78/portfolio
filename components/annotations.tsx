import Link from "next/link";
import { profile } from "@/content/profile";
import { experience } from "@/content/work";

const notes = {
  dashboard: [
    "Dashboard design",
    "I built views for KPIs, time series, geographic comparisons and audience trends.",
  ],
  pages: ["Interface development", "I used React and TypeScript across the artist and company environments."],
  data: [
    "APIs and queries",
    "I developed NestJS endpoints and wrote SQL queries with Kysely to aggregate the data.",
  ],
  gaps: [
    "Data quality",
    "I traced inconsistencies to missing records and irregular updates from external services.",
  ],
};

function Term({ id, children }: { id: keyof typeof notes; children: string }) {
  return (
    <a className={`term ${id}`} id={`term-${id}`} href={`#note-${id}`} aria-describedby={`note-${id}`}>
      {children}
    </a>
  );
}

export function Experience() {
  return (
    <section className="columns chapter experience" id="experience">
      <div className="label">
        <h2>{experience.name}</h2>
        <p>
          {profile.work.role}
          <br />
          {profile.work.contract}
          <br />
          {experience.period}
          <br />
          {profile.city}, {profile.country}
        </p>
      </div>
      <div className="prose-copy">
        <h3>Building analytics tools for artists and their teams</h3>
        <p>
          At {experience.name}, artists track their audiences, campaigns and music performance. I was the main
          developer on the redesign of the <Term id="dashboard">artist dashboard</Term> and built{" "}
          <Term id="pages">more than ten pages</Term> across the platform.
        </p>
        <p>
          Behind those views, I <Term id="data">combine data</Term> from our databases with Spotify, HubSpot
          and Soundcharts. Part of my work is finding out why <Term id="gaps">figures disagree</Term>.
        </p>
        <Link className="read" href={`/work/${experience.slug}`}>
          Read the case study
        </Link>
      </div>
      <aside className="notes" aria-label="Engineering notes">
        {Object.entries(notes).map(([id, [title, body]]) => (
          <p key={id} id={`note-${id}`} tabIndex={-1} className={id}>
            <a href={`#term-${id}`} aria-label={`${title}, return to text`}>
              {title}.
            </a>{" "}
            {body}
          </p>
        ))}
      </aside>
    </section>
  );
}
