import { Link } from "react-router-dom";
import { ArrowRight, BatteryCharging, Gauge, MonitorSmartphone, Zap } from "lucide-react";

const newBike = {
  name: "ElectroGlide Pro",
  type: "Electric",
  description:
    "Experience the future of riding. A powerful motor, extended-range battery and smart connectivity — all in one sleek frame.",
  image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=1200&q=80",
  features: [
    { icon: Zap, label: "500W Motor" },
    { icon: Gauge, label: "80 km Range" },
    { icon: MonitorSmartphone, label: "Smart Display" },
    { icon: BatteryCharging, label: "Quick Charge" },
  ],
};

export default function NewBikeAnnouncement() {
  return (
    <section className="pb-20 lg:pb-28">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl bg-zinc-950 text-white">
          <div className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full bg-orange-500/30 blur-3xl" />
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="relative p-8 sm:p-12 lg:p-16">
              <span className="inline-flex items-center gap-2 rounded-full bg-orange-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-orange-400">
                New arrival
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold md:text-5xl">
                Meet the <span className="text-gradient">{newBike.name}</span>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-zinc-400">{newBike.description}</p>
              <ul className="mt-8 grid grid-cols-2 gap-3">
                {newBike.features.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
                    <Icon className="h-4 w-4 text-orange-400" />
                    {label}
                  </li>
                ))}
              </ul>
              <Link
                to="/allbikes"
                className="group mt-10 inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:brightness-110"
              >
                Reserve now
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="relative h-72 sm:h-96 lg:h-full lg:min-h-[560px]">
              <img src={newBike.image} alt={newBike.name} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent lg:bg-gradient-to-r" />
              <div className="absolute bottom-6 right-6 rounded-2xl border border-white/15 bg-black/40 px-5 py-4 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-wider text-zinc-400">{newBike.type}</p>
                <p className="font-display text-lg font-semibold">{newBike.name}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
