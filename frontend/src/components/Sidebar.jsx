import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Logo from "./Logo";
import { useAuth } from "../AuthContext";

const links = [
  { to: "/", label: "Home", icon: "⌂" },
  { to: "/converter", label: "Bet Converter", icon: "⇄" },
  { to: "/predictions", label: "AI Predictions", icon: "◈" },
  { to: "/settings", label: "Settings", icon: "⚙" },
];

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const close = () => setOpen(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-30 flex h-16 items-center justify-between border-b border-line bg-ink/95 px-5 backdrop-blur lg:hidden">
        <Link to="/" onClick={close} aria-label="Betlyze home"><Logo size={32} /></Link>
        <button aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)} className="rounded-lg p-2 hover:bg-paper/5">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </header>

      <aside className={`betlyze-sidebar fixed inset-y-0 left-0 z-20 flex w-64 flex-col justify-between border-r border-line p-5 pt-20 transition-transform lg:translate-x-0 lg:pt-8 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex flex-col gap-9">
          <Link to="/" aria-label="Betlyze home" className="hidden lg:block"><Logo size={40} /></Link>
          <nav className="flex flex-col gap-2">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === "/"} onClick={close}
                className={({ isActive }) => `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold transition-all ${isActive ? "bg-brand-deep text-white shadow-lg shadow-brand/15" : "text-paper/75 hover:bg-white/5 hover:text-paper"}`}>
                <span className="w-5 text-center text-lg" aria-hidden="true">{link.icon}</span>{link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
          <p className="mb-3 text-xs font-bold uppercase tracking-[.16em] text-brand-soft">Your account</p>
          {user ? (
            <>
              <p className="truncate px-1 text-sm text-paper/70">Signed in as</p>
              <p className="truncate px-1 pb-2 font-bold text-paper">{user.username}</p>
              <button onClick={() => { logout(); close(); }} className="w-full rounded-lg border border-line px-4 py-2.5 text-center text-sm font-semibold hover:border-brand">Log out</button>
            </>
          ) : (
            <div className="flex flex-col gap-2">
              <Link to="/login" onClick={close} className="rounded-lg border border-line px-4 py-2.5 text-center text-sm font-semibold hover:border-brand">Log in</Link>
              <Link to="/signup" onClick={close} className="rounded-lg bg-brand-deep px-4 py-2.5 text-center text-sm font-bold text-white hover:bg-brand">Sign up</Link>
            </div>
          )}
        </div>
      </aside>

      {open && <button aria-label="Close menu" onClick={close} className="fixed inset-0 z-10 bg-black/70 lg:hidden" />}
    </>
  );
}
