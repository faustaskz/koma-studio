import Link from 'next/link';
import Image from 'next/image';
import { SERVICES, CONTACT_EMAIL } from './data';

export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="k-footer">
      <div className="k-shell">
        <div className="k-footer__grid">
          <div className="k-footer__brand">
            <Image src="/brand/koma-logo-3-white.webp" alt="KOMA Studio" width={900} height={223} />
            <p>Google Ads, Meta Ads, SEO ir modernių svetainių kūrimas verslams, kurie nori augti.</p>
          </div>
          <div>
            <h4>Paslaugos</h4>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.key}><Link href={s.href}>{s.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Studija</h4>
            <ul>
              <li><Link href="/#procesas">Kaip dirbame</Link></li>
              <li><Link href="/#darbai">Darbai</Link></li>
              <li><Link href="/#kontaktai">Kontaktai</Link></li>
            </ul>
          </div>
          <div>
            <h4>Informacija</h4>
            <ul>
              <li><Link href="/privatumo-politika">Privatumo politika</Link></li>
              <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
              <li><span style={{ fontSize: 17 }}>Vilnius, Lietuva</span></li>
            </ul>
          </div>
        </div>
        <div className="k-footer__bottom">
          <span>© {year} KOMA Studio. Visos teisės saugomos.</span>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
      </div>
    </footer>
  );
}
