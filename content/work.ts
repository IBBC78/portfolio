import { profile } from "./profile";

export type Slug = "base-for-music" | "urban-economy" | "smartrace" | "c-wire";

type Section = { title: string; paragraphs: string[]; note?: string };
export type Study = {
  slug: Slug;
  name: string;
  period: string;
  category: string;
  headline: string;
  summary: string;
  tools: string;
  caption: string;
  repository?: string;
  sections: Section[];
};

const { work } = profile;
export const experience: Study = {
  slug: "base-for-music",
  name: work.company,
  period: `${work.since} – ${work.end}`,
  category: `${work.role} · ${work.contract}`,
  headline: "What goes into an artist’s analytics dashboard?",
  summary:
    "I was the main developer on the redesign of the artist analytics dashboard, from the interface to the queries behind it.",
  tools: "React, TypeScript, NestJS, SQL, Kysely",
  caption:
    "How a figure reaches the screen. This sketch groups the work by responsibility and omits internal architecture.",
  sections: [
    {
      title: "The product",
      paragraphs: [
        `Artists and music industry teams use ${work.company} to follow their audiences, track advertising campaigns and see how their music is performing.`,
        "Take a change in audience size. A single total tells an artist very little about when the change happened or where listeners are based. Those questions call for different views of the same data.",
      ],
      note: "The platform has separate environments for artists and companies. I developed more than ten pages across the two.",
    },
    {
      title: "My role",
      paragraphs: [
        "I was the main developer on the redesign of the artist analytics dashboard. I built React and TypeScript views for key figures, changes over time, geographic breakdowns and performance comparisons.",
        "I also contributed to the new application architecture. On the backend I developed and maintained NestJS endpoints, using Kysely to write SQL queries and aggregate records for the interface.",
      ],
      note: "A time series preserves the order of observations. A geographic view groups observations by place. Each asks a different question of the underlying records.",
    },
    {
      title: "Data quality",
      paragraphs: [
        "I integrated records from our databases with data from Spotify, HubSpot and Soundcharts. Each service updates on its own schedule, and some records arrive incomplete.",
        "That creates an ambiguity when comparing periods. A missing observation and a measured zero can look identical in a total, even though they mean different things. I investigated and resolved inconsistencies caused by missing information and irregular updates across sources.",
      ],
      note: "An external service determines when its data becomes available. A calculation can only describe the observations it has received.",
    },
  ],
};

export const countryFits = [
  ["France", 0.758],
  ["United States", 0.979],
  ["China", 0.974],
  ["Nigeria", 0.36],
  ["Malawi", 0.559],
  ["Sudan", 0.2],
] as const;

export const projects: Study[] = [
  {
    slug: "urban-economy",
    name: "Urban Economy",
    period: "2025",
    category: "Data analysis and econometrics",
    headline: "How does urbanisation relate to GDP per person?",
    summary:
      "We compared World Bank data across countries. I worked on scatter plots, correlations and linear regression.",
    repository: "https://github.com/cy-tech-projects/urban-economy",
    tools: "Python, Pandas, Matplotlib, statsmodels",
    caption:
      "R² for six separate regressions of log GDP per capita on log urban population share. Source data and estimates come from the team’s final notebook.",
    sections: [
      {
        title: "The question",
        paragraphs: [
          "Do countries with a higher share of urban residents also have higher incomes per person? Our team used GDP per capita in current US dollars as a measure of economic development.",
          "We reshaped the World Bank tables into one row per country and year, then joined them in Pandas. We excluded regional aggregates, microstates, years before 1980 and extreme values.",
        ],
        note: "Urbanisation here means the percentage of people living in urban areas. It measures the share at a point in time.",
      },
      {
        title: "My contribution",
        paragraphs: [
          "I contributed scatter plots, correlation analysis and linear regression, and plotted how the indicators evolved over time. I also explored changes in GDP between observations.",
          "Our final notebook fitted a log–log model to the pooled observations and repeated the analysis for six countries. We then added an education indicator to a multiple regression.",
        ],
        note: "The points in the figure show how much of the variation in log GDP per capita each country’s model explains.",
      },
      {
        title: "Reading the results",
        paragraphs: [
          "The pooled association was positive. The simple model had an R² of 0.521 across 7,985 observations. In the country models, R² ranged from 0.200 in Sudan to 0.979 in the United States.",
          "The model with education had an R² of 0.573, but only 2,643 observations. The change in sample makes it impossible to attribute that difference to education alone. These associations do not establish causation.",
        ],
        note: "Both urban share and GDP per person can rise over time. A shared trend can produce a close fit even without a direct causal relationship.",
      },
    ],
  },
  {
    slug: "smartrace",
    name: "SmartRace",
    period: "2026",
    category: "Software engineering and real-time systems",
    headline: "Following a simulated race as it happens",
    summary:
      "I built the race simulation and live data distribution for a team platform that manages circuit events.",
    repository: "https://github.com/raphael950/SmartFest",
    tools: "TypeScript, AdonisJS, React, Inertia.js, Socket.IO, PostgreSQL, Supabase, Docker",
    caption:
      "One simulated update can reach several viewers. The branches illustrate how the live feed works.",
    sections: [
      {
        title: "The event",
        paragraphs: [
          "Our team built a platform for circuit events. Organisers manage incidents and connected objects while viewers follow race timing. A page loaded at the start of a race quickly falls out of date.",
        ],
        note: "The engineering problem was to keep an open timing view up to date as the race changed.",
      },
      {
        title: "My contribution",
        paragraphs: [
          "I built the simulation engine that generates race data and worked on the real-time communication layer. I used Socket.IO to distribute updates to connected clients as the simulation progressed.",
          "I also worked on PostgreSQL database design and integration, connected object management and email features. The application uses AdonisJS with Inertia.js and React.",
        ],
        note: "The simulation produces the race state. The live connection carries changes to clients, while PostgreSQL holds application records.",
      },
      {
        title: "Scope",
        paragraphs: [
          "The live timing view can follow a simulated event. A simulation gives us a controllable source of updates, but it cannot establish how the system would perform with trackside sensors, intermittent connections or a full crowd of viewers.",
        ],
      },
    ],
  },
  {
    slug: "c-wire",
    name: "C-Wire",
    period: "2024–2025",
    category: "Algorithms and data processing",
    headline: "Which substations are carrying too much load?",
    summary:
      "We aggregated electricity consumption by substation. I worked on the AVL trees in C and the graphs in Gnuplot.",
    repository: "https://github.com/gaspardsaves/genElec-MEF2-B",
    tools: "C, Shell, Unix, Gnuplot, LaTeX",
    caption: "A left rotation restores balance while preserving the order of three example station keys.",
    sections: [
      {
        title: "The network",
        paragraphs: [
          "Our team needed to compare a substation’s capacity with the combined demand of the consumers it serves. Each incoming line could refer to a station we had already seen, so we needed a way to find and update the right total repeatedly.",
        ],
        note: "The command line selects a voltage level, consumer category and optionally a power plant.",
      },
      {
        title: "My contribution",
        paragraphs: [
          "I worked with a teammate on the AVL trees. I implemented station creation and insertion routines and worked on balance factors. The tree keeps station identifiers in order so we can find a station again as we process the file.",
          "An ordered stream of identifiers can stretch a plain search tree into a chain. Rotations keep an AVL tree balanced, which keeps lookup and insertion logarithmic in the number of stations.",
          "I also worked on Gnuplot output so we could inspect differences between capacity and demand visually.",
        ],
        note: "The shell script filters records. The C program accumulates demand by station, and Gnuplot and LaTeX produce the graphical report.",
      },
      {
        title: "Output and limits",
        paragraphs: [
          "The tool writes station totals to CSV. The combined low-voltage analysis also generates graphs and a PDF report. A total above capacity flags a possible overload in the input data. It cannot tell us when that condition occurred or how long it lasted.",
        ],
      },
    ],
  },
];

export const studies = [experience, ...projects];
