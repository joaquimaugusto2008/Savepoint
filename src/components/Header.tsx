import Link from "next/link";
import NavLinks from "./NavLinks";
import HeaderSearch from "./HeaderSearch";
import UserMenu from "./UserMenu";

export default function Header() {
  return (
    <header className="top">
      <div className="wrap">
        <Link className="logo" href="/">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="M16 2 26 16 16 30 6 16Z" fill="#2f8f5b" />
            <path d="M16 2 26 16H16Z" fill="#fff" opacity=".55" />
            <path d="M16 30 6 16h10Z" fill="#d8c39a" opacity=".9" />
          </svg>
          Save Point
        </Link>
        <NavLinks />
        <HeaderSearch />
        <UserMenu />
      </div>
    </header>
  );
}
