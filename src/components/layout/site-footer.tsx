"use client";

import { usePathname } from "next/navigation";
import { ArrowRight, Instagram } from "lucide-react";
import { a11y, footer, growthFooter, mainNavigation, routes } from "@/content/site";
import { NavLink } from "./nav-link";
import { SocialIcons } from "./social-icons";
import { Wordmark } from "./wordmark";

// Shared footer F1 for every page (D-010): 22 October 2026 Home footer,
// references p023 (desktop), p087 (tablet), p093 (phone).
// Growth pages use footer F3 of walkthrough p. 26–31 instead (D-040).
export function SiteFooter() {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  if (pathname === routes.growth || pathname.startsWith(routes.growth + "/")) return <GrowthFooter />;
  return (
    <footer className="site-footer">
      <div className="footer-row">
        <div className="footer-brand">
          <Wordmark inverse className="footer-wordmark" />
          <p className="footer-tagline">{footer.tagline}</p>
        </div>
        <nav aria-label={a11y.footerNavigation} className="footer-links">
          {mainNavigation.map((item) => <NavLink key={item.label} item={item} className="footer-link" />)}
        </nav>
        <div className="footer-actions">
          <SocialIcons />
          <NavLink item={footer.subscribe} className="footer-subscribe" />
        </div>
      </div>
    </footer>
  );
}

function GrowthFooter() {
  const f = growthFooter;
  return (
    <footer className="site-footer is-f3">
      <div className="f3-row">
        <div className="f3-brand">
          <Wordmark inverse className="footer-wordmark" />
          <p>{f.tagline}</p>
        </div>
        <nav aria-label={a11y.footerNavigation} className="f3-groups">
          <div className="f3-group">
            <p className="f3-title">{f.quickLinks.title}</p>
            <ul>{f.quickLinks.items.map((item) => <li key={item.label}><NavLink item={item} className="f3-link" /></li>)}</ul>
          </div>
          <div className="f3-group is-issues">
            <p className="f3-title">{f.keyIssues.title}</p>
            <ul>{f.keyIssues.items.map((item) => <li key={item.label}><NavLink item={item} className="f3-link" /></li>)}</ul>
          </div>
        </nav>
        <div className="f3-group is-connect">
          <p className="f3-title">{f.connect}</p>
          {/* No social URLs were supplied: visible but inert, as in footer F1 (D-009). */}
          <ul className="f3-social" aria-label={a11y.social}>
            <li>
              <svg viewBox="0 0 24 24" role="img" aria-label={a11y.facebook}>
                <path fill="currentColor" d="M13.3 23v-8.2h2.6l.4-3h-3V9.9c0-.9.3-1.5 1.5-1.5h1.6V5.7a21 21 0 0 0-2.3-.1c-2.3 0-3.9 1.4-3.9 4v2.2H7.6v3h2.6V23z" />
              </svg>
            </li>
            <li><Instagram role="img" aria-label={a11y.instagram} strokeWidth={2.1} /></li>
            <li>
              <svg viewBox="0 0 24 24" role="img" aria-label={a11y.email}>
                <path fill="currentColor" d="M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v.4l-10 6.2L2 5.9zm0 2.75 9.47 5.87a1 1 0 0 0 1.06 0L22 8.25V18.5a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5z" />
              </svg>
            </li>
          </ul>
        </div>
        <NavLink item={f.getInvolved} className="f3-cta">
          {f.getInvolved.label}<ArrowRight aria-hidden="true" strokeWidth={2} />
        </NavLink>
      </div>
    </footer>
  );
}
