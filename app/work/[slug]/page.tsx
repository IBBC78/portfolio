import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StudyFigure } from "@/components/diagrams";
import { studies } from "@/content/work";
import { profile } from "@/content/profile";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return studies.map(({ slug }) => ({ slug }));
}

async function getStudy({ params }: Props) {
  const { slug } = await params;
  return studies.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { name, summary, slug } = await getStudy(props);
  const path = `/work/${slug}`;
  return {
    title: name,
    description: summary,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      title: name,
      description: summary,
      url: path,
      siteName: profile.name,
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: profile.name }],
    },
  };
}

export default async function WorkPage(props: Props) {
  const study = await getStudy(props);
  const { name, period, category, headline, tools, sections, repository } = study;
  return (
    <article>
      <header className="columns study-header">
        <div className="meta">
          <Link className="back" href={repository ? "/#projects" : "/#experience"}>
            ← {repository ? "Projects" : "Experience"}
          </Link>
          <p>
            <strong>{name}</strong>
            <br />
            {period}
            <br />
            {category}
          </p>
        </div>
        <h1>{headline}</h1>
        <StudyFigure study={study} />
      </header>
      {sections.map(({ title, paragraphs, note }, index) => (
        <section key={title} className="chapter columns">
          <h2>{title}</h2>
          <div className="prose-copy">
            {paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <aside className="notes" aria-label={`${title} notes`}>
            {note && <p>{note}</p>}
            {index === 0 && (
              <>
                <p>
                  <strong>Tools.</strong> {tools}
                </p>
                {repository && (
                  <p>
                    Group project at {profile.studies.school}.<br />
                    <a className="read" href={repository}>
                      View repository on GitHub ↗
                    </a>
                  </p>
                )}
              </>
            )}
            {index === sections.length - 1 && (
              <p>
                <Link className="read" href="/#projects">
                  All projects →
                </Link>
              </p>
            )}
          </aside>
        </section>
      ))}
    </article>
  );
}
