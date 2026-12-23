import { countryFits, type Slug, type Study } from "@/content/work";

function Tree({ balanced }: { balanced: boolean }) {
  const keys = balanced
    ? [
        [100, 25],
        [45, 98],
        [155, 98],
      ]
    : [
        [45, 25],
        [100, 85],
        [155, 145],
      ];
  return (
    <svg viewBox="0 0 200 170" aria-hidden="true">
      <path
        d={balanced ? "M45 98L100 25L155 98" : "M45 25L155 145"}
        stroke="currentColor"
        fill="none"
        strokeWidth="1.5"
      />
      {keys.map(([x, y], i) => (
        <g key={x}>
          <circle cx={x} cy={y} r={22} fill={x === 100 ? "currentColor" : "var(--color-mist)"} />
          <text x={x} y={y + 6} fontSize={18} textAnchor="middle" fill={x === 100 ? "white" : "currentColor"}>
            {balanced ? [2, 1, 3][i] : i + 1}
          </text>
        </g>
      ))}
    </svg>
  );
}

function Rotation() {
  return (
    <div
      className="rotation flex items-center justify-evenly"
      role="img"
      aria-label="Before rotation, key 1 has right child 2 with right child 3. After rotation, 2 has children 1 and 3."
    >
      <Tree balanced={false} />
      <span aria-hidden="true">→</span>
      <Tree balanced />
    </div>
  );
}

function FitChart() {
  return (
    <div className="fit-chart">
      <div aria-hidden="true">
        <span>Country</span>
        <span className="flex justify-between">
          <span>0</span>
          <span>0.5</span>
          <span>1</span>
        </span>
        <span>R²</span>
      </div>
      {countryFits.map(([name, value]) => (
        <div key={name}>
          <span>{name}</span>
          <div className="track">
            <div style={{ width: value * 100 + "%" }} />
          </div>
          <span>
            <span className="sr-only">R squared </span>
            {value.toFixed(3)}
          </span>
        </div>
      ))}
    </div>
  );
}

function Branches() {
  return (
    <svg className="branches" viewBox="0 0 90 300" preserveAspectRatio="none" aria-hidden="true">
      <path
        className="narrow"
        d="M15 0C15 150 45 150 45 300M45 0V300M75 0C75 150 45 150 45 300"
        fill="none"
        stroke="currentColor"
        vectorEffect="non-scaling-stroke"
        strokeWidth="1.5"
      />
      <path
        className="wide"
        d="M0 50C45 50 45 150 90 150M0 150H90M0 250C45 250 45 150 90 150"
        fill="none"
        stroke="currentColor"
        vectorEffect="non-scaling-stroke"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function Flow({ race }: { race: boolean }) {
  const branches = race
    ? ["Viewer A", "Viewer B", "Viewer C"]
    : ["Internal data", "Music services", "CRM data"];
  const steps = race ? ["Socket.IO", "Race update", "Simulation"] : ["Aggregation", "API", "Dashboard"];
  return (
    <div
      className={`flow ${race ? "race" : ""}`}
      role="img"
      aria-label={
        race
          ? "The simulation produces a race update distributed via Socket.IO to three viewers."
          : "Internal data, music services and CRM data feed aggregation, an API and a dashboard."
      }
    >
      <div className="sources">
        {branches.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <Branches />
      {steps.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}

export function StudyFigure({ study }: { study: Study }) {
  return (
    <figure className="plate">
      {study.slug === "urban-economy" ? (
        <FitChart />
      ) : study.slug === "c-wire" ? (
        <Rotation />
      ) : (
        <Flow race={study.slug === "smartrace"} />
      )}
      <figcaption>{study.caption}</figcaption>
    </figure>
  );
}

export function Preview({ slug }: { slug: Slug }) {
  return (
    <svg
      className={`preview ${slug}`}
      viewBox="0 0 200 90"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden="true"
    >
      {slug === "urban-economy" ? (
        countryFits.map(([name, value], i) => (
          <g key={name} transform={`translate(0 ${10 + i * 14})`}>
            <path stroke="var(--color-rule)" d="M10 0H190" />
            <path className="measure" pathLength="1" d={`M10 0h${value * 180}`} />
            <circle className="measure-dot" cx={10 + value * 180} r="3" fill="currentColor" />
          </g>
        ))
      ) : slug === "smartrace" ? (
        <g>
          <path d="M10 45H190M96 45C133 45 126 12 160 12H190M96 45C133 45 126 78 160 78H190" />
          {["H190", "C133 45 126 12 160 12H190", "C133 45 126 78 160 78H190"].map((branch) => (
            <path
              key={branch}
              className="transmission"
              pathLength="1"
              strokeWidth="4"
              d={`M10 45H96${branch}`}
            />
          ))}
          {[10, 52, 96, 190, 190, 190].map((x, i) => (
            <circle
              key={i}
              cx={x}
              cy={[45, 45, 45, 45, 12, 78][i]}
              r={5}
              fill={i < 3 ? "var(--color-mist)" : "currentColor"}
            />
          ))}
        </g>
      ) : (
        <g>
          <path d="M20 14L74 76M88 45H112M105 38L112 45L105 52M130 60L155 18L180 60" />
          <circle className="pivot" cx="47" cy="45" r="13" />
          {[
            [20, 14],
            [47, 45],
            [74, 76],
            [130, 60],
            [155, 18],
            [180, 60],
          ].map(([x, y]) => (
            <circle
              key={x}
              cx={x}
              cy={y}
              r="7"
              fill={x === 47 || x === 155 ? "currentColor" : "var(--color-mist)"}
            />
          ))}
        </g>
      )}
    </svg>
  );
}
