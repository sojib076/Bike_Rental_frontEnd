import { ArrowRight, Clock, ShieldCheck, Star } from "lucide-react";
import { Link } from "react-router-dom";
import SearchBar from "./Seacrchform";

const stats = [
    { value: "100+", label: "Bikes in fleet" },
    { value: "24/7", label: "Pickup support" },
    { value: "4.9", label: "Average rating" },
];

const Banner = () => {
    return (
        <section id="top" className="relative isolate min-h-[92vh] overflow-hidden bg-zinc-950">
            <img
                src="https://autobike.templaza.net/wp-content/uploads/2023/05/paul-kansonkho-1920.jpg"
                alt=""
                className="absolute inset-0 -z-20 h-full w-full object-cover opacity-60"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-zinc-950/20" />
            <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-background to-transparent" />
            <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-orange-500/30 blur-3xl" />

            <div className="container flex min-h-[92vh] flex-col justify-center pb-24 pt-32">
                <div className="max-w-2xl">
                    <span data-aos="fade-up" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-400" />
                        Need a bike for a short time?
                    </span>
                    <h1
                        data-aos="fade-up"
                        data-aos-delay="100"
                        className="mt-6 font-display text-5xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
                    >
                        Ride the city <br />
                        <span className="text-gradient">on your terms.</span>
                    </h1>
                    <p data-aos="fade-up" data-aos-delay="200" className="mt-6 max-w-lg text-lg leading-relaxed text-zinc-300">
                        Over 100 well-maintained bikes ready to go. Book by the hour, pick up in minutes, and explore without limits.
                    </p>

                    <div data-aos="fade-up" data-aos-delay="300">
                        <SearchBar />
                    </div>

                    <div data-aos="fade-up" data-aos-delay="400" className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-zinc-300">
                        <Link to="/allbikes" className="group inline-flex items-center gap-1.5 font-semibold text-white">
                            Browse all bikes
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                        <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-orange-400" /> Insured rides</span>
                        <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-orange-400" /> Hourly pricing</span>
                    </div>
                </div>

                <div data-aos="fade-up" data-aos-delay="500" className="mt-16 grid max-w-xl grid-cols-3 gap-4">
                    {stats.map((s) => (
                        <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                            <p className="flex items-center gap-1 font-display text-2xl font-bold text-white sm:text-3xl">
                                {s.value}
                                {s.label === "Average rating" && <Star className="h-5 w-5 fill-orange-400 text-orange-400" />}
                            </p>
                            <p className="mt-1 text-xs text-zinc-400 sm:text-sm">{s.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Banner;
