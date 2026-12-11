import Link from "next/link";

export const metadata = { title: "Stránka nenalezena" };

export default function NotFound() {
  return (
    <section className="section">
      <div className="container narrow center">
        <h1>Stránka nenalezena</h1>
        <p className="lead">Tahle stránka na webu chalupy není.</p>
        <Link href="/" className="btn btn-primary">Zpět na úvod</Link>
      </div>
    </section>
  );
}
