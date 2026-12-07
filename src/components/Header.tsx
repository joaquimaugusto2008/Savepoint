import Link from "next/link";
import NavLinks from "./NavLinks";

export default function Header() {
  return (
    <header className="top">
      <div className="wrap">
        <Link className="logo" href="/">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="M16 2 26 16 16 30 6 16Z" fill="#19e0d0" />
            <path d="M16 2 26 16H16Z" fill="#fff" opacity=".55" />
            <path d="M16 30 6 16h10Z" fill="#ff2a8a" opacity=".8" />
          </svg>
          Save Point
        </Link>
        <NavLinks />
      </div>
    </header>
  );
}
