import { Bike, Clock, Leaf, Shield } from "lucide-react";

const reasons = [
    {
        icon: Bike,
        title: "Wide selection",
        description: "From city cruisers to sport bikes — find the right ride for every rider and terrain.",
    },
    {
        icon: Clock,
        title: "Flexible rentals",
        description: "Rent by the hour, day or week. Our options fit your schedule, not the other way around.",
    },
    {
        icon: Shield,
        title: "Safety first",
        description: "Every bike is regularly serviced and comes with complimentary safety gear.",
    },
    {
        icon: Leaf,
        title: "Eco-friendly",
        description: "Explore more while reducing your footprint. Good for you, good for the city.",
    },
];

const steps = [
    { n: "01", title: "Pick a bike", text: "Browse the fleet and filter by brand or model." },
    { n: "02", title: "Book your time", text: "Choose a start time and pay a small deposit." },
    { n: "03", title: "Ride & return", text: "Enjoy the ride, return it, and pay only for the hours used." },
];

export default function WhyChooseUs() {
    return (
        <section className="section relative overflow-hidden bg-muted/40">
            <div className="grid-bg pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
            <div className="container relative">
                <div className="mx-auto max-w-2xl text-center">
                    <span className="eyebrow">Why OkayBike</span>
                    <h2 className="section-title mt-4">Built for riders who just want to go</h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Top-notch service, honest pricing, and bikes you can trust.
                    </p>
                </div>

                <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {reasons.map((reason, i) => (
                        <div
                            key={reason.title}
                            data-aos="fade-up"
                            data-aos-delay={i * 80}
                            className="group rounded-2xl border border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-1 hover:border-primary/40"
                        >
                            <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                                <reason.icon className="h-6 w-6" />
                            </div>
                            <h3 className="mt-5 text-lg font-semibold">{reason.title}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{reason.description}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-20 grid gap-6 md:grid-cols-3">
                    {steps.map((s) => (
                        <div key={s.n} className="relative border-t border-border pt-6">
                            <span className="font-display text-sm font-bold text-primary">{s.n}</span>
                            <h3 className="mt-2 text-xl font-semibold">{s.title}</h3>
                            <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
