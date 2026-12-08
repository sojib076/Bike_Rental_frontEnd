import { Quote, Star } from "lucide-react";

const testimonials = [
    {
        name: "John Doe",
        job: "Software Engineer",
        testimony: "Booking took less than a minute and the bike was in perfect shape. Easily the smoothest rental I've had.",
    },
    {
        name: "Sojib Das",
        job: "Software Engineer",
        testimony: "Best place to hire bikes for short and long trips. Fair prices and super friendly support.",
    },
    {
        name: "Ayesha Rahman",
        job: "Designer",
        testimony: "I rent every weekend to explore the city. The hourly pricing is honest and the fleet is always fresh.",
    },
];

const Testimonials = () => {
    return (
        <section className="section">
            <div className="container">
                <div className="mx-auto max-w-2xl text-center">
                    <span className="eyebrow">Testimonials</span>
                    <h2 className="section-title mt-4">Loved by riders</h2>
                </div>

                <div className="mt-14 grid gap-6 md:grid-cols-3">
                    {testimonials.map((t, i) => (
                        <figure
                            key={i}
                            data-aos="fade-up"
                            data-aos-delay={i * 100}
                            className="relative flex flex-col rounded-2xl border border-border bg-card p-7 shadow-soft"
                        >
                            <Quote className="absolute right-6 top-6 h-8 w-8 text-primary/15" />
                            <div className="flex gap-0.5">
                                {Array.from({ length: 5 }).map((_, s) => (
                                    <Star key={s} className="h-4 w-4 fill-orange-400 text-orange-400" />
                                ))}
                            </div>
                            <blockquote className="mt-5 flex-1 text-base leading-relaxed text-card-foreground">
                                “{t.testimony}”
                            </blockquote>
                            <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                                <span className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 font-semibold text-primary">
                                    {t.name.split(" ").map((p) => p[0]).join("")}
                                </span>
                                <div>
                                    <p className="font-semibold">{t.name}</p>
                                    <p className="text-sm text-muted-foreground">{t.job}</p>
                                </div>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
