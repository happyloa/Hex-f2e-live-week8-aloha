import type { ReactNode } from "react";
import { Icon } from "./icon";
import { MobileMenu } from "./mobile-menu";
import { Photo } from "./photo";
import { Subscribe } from "./subscribe";

import { legalPages } from "@/lib/legal";

export function Header({
  member = false,
  login = false,
}: {
  member?: boolean;
  login?: boolean;
}) {
  return (
    <header className={"site-header" + (login ? " login-header" : "")}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="site-container header-row">
        {!login && <MobileMenu member={member} />}
        <a className="logo" href="/" aria-label="ALOHA homepage">
          <img src="/img/logo-aloha.svg" alt="ALOHA" width="96" height="24" />
        </a>
        {login ? (
          <a className="login-close" href="/" aria-label="Close login">
            <Icon name="close" />
          </a>
        ) : (
          <nav className="header-links" aria-label="Main navigation">
            <a
              className="header-desktop"
              href="/info/language"
              aria-label="Language"
            >
              <Icon name="globe" />
              <Icon name="caret" />
            </a>
            {member ? (
              <a
                className="member-nav"
                href="/member"
                aria-label="David Lin account"
              >
                <Photo asset="profile" alt="" sizes="24px" />
                <span className="header-desktop">
                  David Lin <Icon name="caret" />
                </span>
              </a>
            ) : (
              <>
                <a className="header-desktop" href="/info/sign-up">
                  Sign up
                </a>
                <a href="/login">Login</a>
              </>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}

function Footer({
  compact = false,
  lined = false,
}: {
  compact?: boolean;
  lined?: boolean;
}) {
  return (
    <footer
      className={
        "site-footer" +
        (compact ? " footer-compact" : "") +
        (lined ? " footer-lined" : "")
      }
    >
      <div
        className={
          compact
            ? "checkout-container footer-row"
            : "site-container footer-row"
        }
      >
        <p>© 2020 ALOHA, Inc. All rights reserved.</p>
        <nav className="legal-links" aria-label="Help and policies">
          {legalPages.map(({ slug, title }) => (
            <a key={slug} href={"/" + slug}>
              {title}
            </a>
          ))}
        </nav>
        {!compact && (
          <nav className="footer-preferences" aria-label="Preferences">
            <a href="/info/language">
              <Icon name="globe" /> English <Icon name="caret" />
            </a>
            <a href="/info/currency">
              <Icon name="dollar" /> TWD <Icon name="caret" />
            </a>
          </nav>
        )}
      </div>
    </footer>
  );
}

export function SiteShell({
  children,
  subscribe,
  compact,
  member,
}: {
  children: ReactNode;
  subscribe?: "wide" | "inline";
  compact?: boolean;
  member?: boolean;
}) {
  return (
    <>
      <Header member={member} />
      <main id="main" className="flex-1">
        {children}
      </main>
      {subscribe && <Subscribe wide={subscribe === "wide"} />}
      <Footer compact={compact} lined={compact || member} />
    </>
  );
}
