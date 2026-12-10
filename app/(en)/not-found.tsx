import Link from "next/link";

export default function NotFound() {
  return (
    <main className="notfound">
      <h1>This page does not exist.</h1>
      <p>It may have belonged to an older version of this site.</p>
      <Link className="btn btn-light" href="/">
        Go to the home page
      </Link>
    </main>
  );
}
