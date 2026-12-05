import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Smartphone,
} from "lucide-react";

const company = {
  name: "GEO LANKA GLOBAL PVT LTD",
  tagline: "Bridging Dreams, Building Futures.",
  address: "No 177/6B Palanwatta, Pannipitiya, Kottawa, Sri Lanka",
  email: "geolankaglobal@gmail.com",
  mobile: "0766105169",
  hotlines: ["0773145788", "0773144584"],
  whatsapp: "94773145788",
};

export default function PublicFooter() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="container-custom grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link to="/" className="text-lg font-semibold tracking-wide">
            GEOLANKA GLOBAL <span className="text-gold">PVT LTD</span>
          </Link>
          <p className="mt-3 font-serif text-xl italic text-gold">
            {company.tagline}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-white/65">
            Personal guidance for Sri Lankan students planning their next
            chapter.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold"
          >
            Plan your application <ArrowUpRight size={16} />
          </Link>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
            Explore
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-y-3 text-sm text-white/70">
            <Link to="/universities">Universities</Link>
            <Link to="/courses">Courses</Link>
            <Link to="/fees">Fees & costs</Link>
            <Link to="/blogs">Student guides</Link>
            <Link to="/about">Our agency</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
            Get in touch
          </h2>
          <div className="mt-4 space-y-3 text-sm text-white/70">
            <a
              className="flex gap-3"
              href={`https://maps.google.com/?q=${encodeURIComponent(company.address)}`}
              target="_blank"
              rel="noreferrer"
            >
              <MapPin size={17} className="shrink-0 text-gold" />
              {company.address}
            </a>
            <a className="flex gap-3" href={`mailto:${company.email}`}>
              <Mail size={17} className="shrink-0 text-gold" />
              {company.email}
            </a>
            <a className="flex gap-3" href={`tel:${company.mobile}`}>
              <Smartphone size={17} className="shrink-0 text-gold" />
              Mobile: {company.mobile}
            </a>
            <p className="flex gap-3">
              <Phone size={17} className="shrink-0 text-gold" />
              <span>
                Hotline:{" "}
                {company.hotlines.map((n, i) => (
                  <span key={n}>
                    {i > 0 && " | "}
                    <a href={`tel:${n}`}>{n}</a>
                  </span>
                ))}
              </span>
            </p>
            <a
              href={`https://wa.me/${company.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-xs font-bold text-navy-deep"
            >
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-custom flex flex-col gap-2 py-5 text-xs text-white/50 sm:flex-row sm:justify-between">
          <span>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </span>
          <span>
            Information is indicative. Confirm details with universities and
            official authorities.
          </span>
        </div>
      </div>
    </footer>
  );
}