import Link from "next/link";

export const metadata = { title: "Page not found | Tony G. Adegua L.T.D." };

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap">
        <h1>Page not found</h1>
        <p><Link className="btn btn-red" href="/">Go to the home page</Link></p>
      </div>
    </section>
  );
}
