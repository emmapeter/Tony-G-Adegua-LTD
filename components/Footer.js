import { company, mailUrl } from "@/lib/company";
import { nav } from "@/lib/content";
import Logo3D from "./Logo3D";

export default function Footer() {
  return (
    <footer className="footer">
      <Logo3D />
      <div className="wrap footer-grid">
        <nav aria-label="Footer">
          <ul>
            {nav.map((item) => (
              <li key={item.href}><a href={`/${item.href}`}>{item.label}</a></li>
            ))}
          </ul>
        </nav>
        <address>
          {company.address.street}<br />
          {company.address.area}<br />
          <a href={`tel:${company.phoneLink}`}>{company.phoneDisplay}</a><br />
          <a href={mailUrl()}>{company.email}</a>
        </address>
      </div>
      <p className="wrap copyright">© {new Date().getFullYear()} {company.name}</p>
    </footer>
  );
}
