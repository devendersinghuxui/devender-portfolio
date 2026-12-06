import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="not-found">
      <span className="eyebrow">404 / A DIFFERENT DIRECTION</span>
      <h1>
        This project
        <br />
        isn’t here.
      </h1>
      <p>Explore the work in my portfolio.</p>
      <Link href="/#work">Back to selected work</Link>
    </main>
  );
}
