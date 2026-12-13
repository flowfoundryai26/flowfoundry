import Icon from "./Icon";
import ConsultationLink from "./ConsultationLink";
import Link from "next/link";
import { SITE, SOCIALS, waLink } from "@/lib/site";
import { navigation, services } from "@/lib/studio";
import StudioBrand from "./StudioBrand";

export default function Footer() {
  return (
    <footer className="studio-footer">
      <div className="studio-wrap">
        <div className="footer-cols">
          <div>
            <StudioBrand />
            <p>
              Founder-led software engineering and intelligent automation from
              Greater Vijayawada, India.
            </p>
            <strong>Build Once. Automate Repeatedly.</strong>
            <div className="social-links">
              {SOCIALS.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noreferrer">
                  {s.label} <Icon />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h2>Quick Links</h2>
            {navigation.map(([name, id]) => (
              <a key={id} href={"/#" + id}>
                {name}
              </a>
            ))}
            <Link href="/founder-led-program">Founder-Led Program</Link>
            <Link href="/careers">Careers</Link>
          </div>
          <div>
            <h2>Services</h2>
            {services.map((s) => (
              <a key={s.id} href={"/#service-" + s.id}>
                {s.title}
              </a>
            ))}
          </div>
          <div>
            <h2>Contact</h2>
            <a href={"mailto:" + SITE.email}>{SITE.email}</a>
            <a href={waLink()} target="_blank" rel="noreferrer">
              WhatsApp <Icon />
            </a>
            <p>Greater Vijayawada, Andhra Pradesh, India</p>
            <ConsultationLink className="text-link" />
          </div>
        </div>
        <div className="footer-base">
          <span>
            © {new Date().getFullYear()} {SITE.name}
          </span>
          <div>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </div>
          <Link href="/#home">
            Back to Top <Icon name="up" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
