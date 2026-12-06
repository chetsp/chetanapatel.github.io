import Link from "next/link";

export default function ComingSoon({ title }: { title: string }) {
  return (
    <main id="main" className="wrap coming-soon">
      <h1>{title}</h1>
      <p>Coming soon</p>
      <Link className="button primary" href="/">
        Back to the portfolio
      </Link>
    </main>
  );
}
