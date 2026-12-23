import Link from "next/link";

export default function NotFound() {
  return (
    <div className="study-header columns">
      <p className="meta">Error 404</p>
      <h1>Page not found</h1>
      <p className="col-start-2">
        <Link className="read" href="/">
          Return to the portfolio
        </Link>
      </p>
    </div>
  );
}
