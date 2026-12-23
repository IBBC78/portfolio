const firstName = "Ibrahima";
const familyName = "Baldé Cissé";

export const profile = {
  firstName,
  familyName,
  name: `${firstName} ${familyName}`,
  city: "Paris",
  country: "France",
  email: "ibrahima.balde.cisse@gmail.com",
  linkedin: "https://www.linkedin.com/in/ibrahimabaldecisse/",
  github: "https://github.com/IBBC78",
  resume: null as string | null,
  work: {
    company: "Base for Music",
    role: "Full-stack developer",
    contract: "Apprenticeship",
    since: "September 2025",
    end: "Present",
  },
  studies: {
    school: "CY Tech",
    university: "CY Cergy Paris Université",
    degree: "Engineering Degree in Computer Science",
    start: 2023,
    graduation: 2028,
    focus: "data science and artificial intelligence",
    courses: [
      "Statistical inference, data analysis, regression and time series analysis",
      "Classification, clustering and the foundations of machine learning and deep learning",
      "Advanced algorithms and database systems",
    ],
  },
  skills: {
    Programming: "Python, TypeScript, SQL, C, R",
    Software: "React, NestJS, AdonisJS, REST APIs, Socket.IO",
    Data: "Pandas, Matplotlib, PostgreSQL, data processing and visualisation",
    Tools: "Git, Docker, Linux, Jira",
  },
  availability: {
    apprenticeship: "data science, artificial intelligence or software engineering",
    internship: "9–12 weeks",
    window: "7 June and 31 August 2027",
  },
};

export const siteUrl = new URL(
  process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
);

export const description = `${profile.name}, ${profile.work.role.toLowerCase()} apprentice at ${profile.work.company} and computer science engineering student at ${profile.studies.school} in ${profile.city}. Selected work in software, data and AI.`;
