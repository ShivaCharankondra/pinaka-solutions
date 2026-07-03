import { Link } from "@tanstack/react-router";
import { Linkedin, Instagram, Facebook, Twitter, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";

const COLS = [
  {
    title: "Company",
    links: [
      { to: "/about", label: "About" },
      { to: "/careers", label: "Careers" },
      { to: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { to: "/services", label: "Software Development" },
      { to: "/services", label: "Cloud Solutions" },
      { to: "/services", label: "Artificial Intelligence" },
      { to: "/services", label: "Data Engineering" },
      { to: "/services", label: "Recruitment & Staffing" },
    ],
  },
  {
    title: "Industries",
    links: [
      { to: "/industries", label: "Healthcare" },
      { to: "/industries", label: "Finance & Banking" },
      { to: "/industries", label: "Manufacturing" },
      { to: "/industries", label: "Retail" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-navy text-white">
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-none bg-brand-blue blur-3xl animate-float-orb" />
        <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-none bg-brand-green blur-3xl animate-float-orb" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="rounded-2xl bg-white p-3 inline-block">
              <Logo className="h-20 w-auto" />
            </div>
            <p className="mt-6 max-w-sm text-white/70 leading-relaxed">
              Pinaka Solutions partners with enterprises to deliver software,
              AI, cloud, data and global talent solutions that scale.
            </p>
              <div className="mt-6 flex items-center gap-3">
                <a
                  href="https://www.linkedin.com/in/pinaka-solutions-374262419"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-none border border-white/15 bg-white/5 hover:bg-white/10 hover:border-brand-accent transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {COLS.map((col) => (
              <div key={col.title}>
                <h4 className="text-sm font-semibold tracking-widest text-brand-accent uppercase">{col.title}</h4>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l, i) => (
                    <li key={i}>
                      <Link to={l.to} className="text-sm text-white/75 hover:text-white inline-flex items-center gap-1 group">
                        {l.label}
                        <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-sm font-semibold tracking-widest text-brand-accent uppercase">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-brand-accent" /> Global HQ — Enterprise Tower</li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-brand-accent" /> 
                <a href="mailto:Pinakasolutionhr@gmail.com" className="hover:text-white transition-colors">Pinakasolutionhr@gmail.com</a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-brand-accent" /> 
                <a href="tel:+19892592071" className="hover:text-white transition-colors">+1 (989) 259-2071</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Pinaka Solutions. All rights reserved.</p>
          <p>Connecting Talent With Opportunity.</p>
        </div>
      </div>
    </footer>
  );
}