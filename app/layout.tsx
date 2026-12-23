import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { description, profile, siteUrl } from "@/content/profile";
import "./globals.css";

const newsreader = localFont({
  src: "./fonts/Newsreader.woff2",
  weight: "200 800",
  variable: "--newsreader",
  adjustFontFallback: "Times New Roman",
});
const instrument = localFont({
  src: "./fonts/Instrument.woff2",
  weight: "400 700",
  variable: "--instrument",
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: `${profile.name} — Software engineering and data`, template: `%s — ${profile.name}` },
  description,
  authors: [{ name: profile.name }],
  openGraph: { type: "website", title: profile.name, description, siteName: profile.name, url: "/" },
};

function Navigation() {
  return (
    <nav aria-label="Main" className="wrap">
      <div className="navigation flex items-center justify-between">
        <Link className="brand font-semibold" href="/">
          {profile.name}
        </Link>
        <div className="menu flex items-center justify-between">
          {["Experience", "Projects", "Studies", "Contact"].map((item) => (
            <a key={item} href={item === "Contact" ? "#contact" : `/#${item.toLowerCase()}`}>
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

function Contact() {
  const { availability, studies, email, linkedin, github, resume } = profile;
  return (
    <footer id="contact">
      <div className="wrap columns">
        <h2>I’m looking for an apprenticeship in {availability.apprenticeship}.</h2>
        <p>
          I’m completing my engineering degree at {studies.school} in {studies.graduation}.
        </p>
        <p>
          I’m also available for an international internship of {availability.internship} between{" "}
          {availability.window}.
        </p>
        <div className="contacts flex flex-wrap">
          <a href={`mailto:${email}`}>{email}</a>
          <a href={linkedin}>LinkedIn</a>
          <a href={github}>GitHub</a>
          {resume && <a href={resume}>Résumé (PDF)</a>}
        </div>
        <a className="top" href="#top">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${instrument.variable}`} data-scroll-behavior="smooth">
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Navigation />
        <main className="wrap" id="main">
          {children}
        </main>
        <Contact />
      </body>
    </html>
  );
}
