import { Bike, Facebook, Instagram, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

const columns = [
  {
    title: "Explore",
    links: [
      { to: "/", label: "Home" },
      { to: "/allbikes", label: "All Bikes" },
      { to: "/about", label: "About" },
      { to: "/contact", label: "Contact Us" },
    ],
  },
  {
    title: "Account",
    links: [
      { to: "/login", label: "Log in" },
      { to: "/signup", label: "Create account" },
      { to: "/dashboard", label: "Dashboard" },
    ],
  },
  {
    title: "Legal",
    links: [
      { to: "/privacy-policy", label: "Privacy Policy" },
      { to: "/terms-of-service", label: "Terms of Service" },
    ],
  },
];

const socials = [
  { href: "https://facebook.com", icon: Facebook, label: "Facebook" },
  { href: "https://twitter.com", icon: Twitter, label: "Twitter" },
  { href: "https://instagram.com", icon: Instagram, label: "Instagram" },
];

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-zinc-950 text-zinc-300">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-orange-500/20 blur-3xl" />
      <div className="container relative py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div className="max-w-sm">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-orange-500 text-white">
                <Bike className="h-5 w-5" />
              </span>
              <span className="font-display text-xl font-bold text-white">
                Okay<span className="text-orange-500">Bike</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              Rent quality bikes by the hour. Explore the city, hit the trails, or just get where you need to go — on your schedule.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-zinc-400">
              <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-orange-500" /> Dhaka, Bangladesh</li>
              <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-orange-500" /> +880 1234 567 890</li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-orange-500" /> hello@okaybike.com</li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-white">{col.title}</h4>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.to}>
                      <Link to={l.to} className="text-sm text-zinc-400 transition-colors hover:text-orange-400">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-zinc-500">© {new Date().getFullYear()} OkayBike. All rights reserved.</p>
          <div className="flex gap-2">
            {socials.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-zinc-400 transition hover:border-orange-500 hover:bg-orange-500 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
