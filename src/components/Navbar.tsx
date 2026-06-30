import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/industries", label: "Industries" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { location } = useRouterState();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  const isHome = location.pathname === "/";

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-2" : "py-4",
      ].join(" ")}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          className={[
            "flex items-center justify-between rounded-none px-4 sm:px-6 transition-all duration-500 bg-white shadow-elegant",
            scrolled ? "h-20" : "h-24",
          ].join(" ")}
        >
          <Link to="/" className="flex items-center gap-2 shrink-0" aria-label="Pinaka Solutions home">
            <Logo className={scrolled ? "h-16 w-auto" : "h-20 w-auto"} />
          </Link>

          <ul className="hidden lg:flex items-center gap-1">
            {NAV.map((item) => {
              const active = location.pathname === item.to;
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={[
                      "relative inline-flex h-9 items-center rounded-none px-4 text-sm font-medium transition-colors text-brand-navy hover:text-brand-blue",
                      active && "text-brand-blue",
                    ].filter(Boolean).join(" ")}
                  >
                    {item.label}
                    {active && (
                      <span className="absolute inset-x-4 bottom-1 h-0.5 rounded-none bg-brand-navy text-white" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="hidden md:inline-flex h-10 items-center gap-1.5 rounded-none bg-brand-navy px-5 text-sm font-semibold text-white hover:bg-brand-blue transition-all"
            >
              Get Started <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className={[
                "lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-none text-brand-navy",
              ].join(" ")}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {open && (
          <div className="lg:hidden mt-2 rounded-3xl glass shadow-elegant p-4 animate-in fade-in slide-in-from-top-2">
            <ul className="flex flex-col gap-1">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium text-brand-navy hover:bg-brand-light"
                  >
                    {item.label}
                    <ArrowRight className="h-4 w-4 text-brand-blue" />
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/contact"
                  className="mt-2 flex items-center justify-center rounded-none bg-brand-navy px-5 py-3 text-sm font-semibold text-white hover:bg-brand-blue"
                >
                  Get Started
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}