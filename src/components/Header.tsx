"use client";
import { Fragment, useEffect, useRef, useState } from "react";
import Link from "next/link";
import ConsultationLink from "./ConsultationLink";
import Icon from "./Icon";
import { usePathname } from "next/navigation";
import { navigation } from "@/lib/studio";
import StudioBrand from "./StudioBrand";

export default function Header() {
  const pathname = usePathname();
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (pathname !== "/") return;
    const sections = navigation.map(([, id]) => document.getElementById(id));
    const update = () => {
      const current = sections
        .filter(
          (el) =>
            el && el.getBoundingClientRect().top <= window.innerHeight * 0.35,
        )
        .at(-1);
      setActive(current?.id ?? "home");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);
  const close = () => setOpen(false);
  return (
    <header
      className="studio-header"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          close();
          toggle.current?.focus();
        }
      }}
    >
      <div className="studio-wrap nav-inner">
        <StudioBrand />
        <button
          className="nav-toggle"
          ref={toggle}
          aria-controls="studio-nav"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
        <nav
          id="studio-nav"
          aria-label="Main navigation"
          className={open ? "is-open" : ""}
        >
          {navigation.map(([label, id]) => (
            <Fragment key={id}>
              {id === "contact" && (
                <>
                  <Link href="/alliance" onClick={close} aria-current={pathname === "/alliance" ? "page" : undefined}>Alliance</Link>
                  <Link href="/careers" onClick={close} aria-current={pathname === "/careers" ? "page" : undefined}>Careers</Link>
                </>
              )}
              <a
                href={"/#" + id}
                aria-current={
                  pathname === "/" && active === id ? "location" : undefined
                }
                onClick={close}
              >
                {label}
              </a>
            </Fragment>
          ))}
        </nav>
        <ConsultationLink
          className="action action-dark nav-cta"
          onClick={close}
        />
      </div>
    </header>
  );
}
