import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from '/images/logo.png';

const links = [
  ["Study in Georgia", "/study-in-georgia"],
  ["Universities", "/universities"],
  ["Courses", "/courses"],
  ["Fees", "/fees"],
  ["Insights", "/blogs"],
  ["About", "/about"],
];

export default function PublicNavbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur">
      <div className="container-custom flex h-[76px] items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <img src={logo} alt="GeoLanka Global" className="h-10 w-10" />
          <span className="leading-tight">
            <strong className="block text-sm text-navy">
              GeoLanka Global
            </strong>
            <small className="text-[11px] uppercase tracking-[0.12em] text-text-secondary">
              Education Consultancy · Sri Lanka
            </small>
          </span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex">
          {links.map(([label, href]) => (
            <NavLink
              key={href}
              to={href}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${isActive ? "text-navy" : "text-text-secondary hover:text-navy"}`
              }
            >
              {label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn-primary !rounded-md !px-5 !py-2.5">
            Talk to an advisor
          </Link>
        </nav>
        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-md text-navy hover:bg-surface lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-border bg-white px-5 pb-5 pt-2 lg:hidden">
          {links.map(([label, href]) => (
            <NavLink
              key={href}
              to={href}
              onClick={() => setOpen(false)}
              className="block border-b border-border py-3 text-sm font-medium text-text-main"
            >
              {label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="btn-primary mt-4 w-full !rounded-md"
          >
            Talk to an advisor
          </Link>
        </nav>
      )}
    </header>
  );
}
