import { FC } from "react";
import { ArrowUpRight, Calendar, Gauge, Settings2, Tag } from "lucide-react";
import { Link } from "react-router-dom";

export interface BikeCardProps {
  id: string;
  bikeName: string;
  imgageurl: string;
  quantity: number;
  description: string;
  brand: string;
  model: string;
  year: number;
  maxSpeed: number;
  price: number;
  refetch?: () => void;
}

const BikeCard: FC<BikeCardProps> = ({
  id,
  bikeName,
  imgageurl,
  quantity,
  description,
  brand,
  model,
  year,
  maxSpeed,
  price,
}) => {
  const available = quantity > 0;

  const specs = [
    { icon: Tag, label: "Brand", value: brand },
    { icon: Settings2, label: "Model", value: model },
    { icon: Calendar, label: "Year", value: year },
    { icon: Gauge, label: "Engine", value: `${maxSpeed} cc` },
  ];

  return (
    <Link
      to={`/bike/${id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={imgageurl}
          alt={bikeName}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <span
          className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold backdrop-blur-md ${
            available ? "bg-emerald-500/90 text-white" : "bg-zinc-900/80 text-zinc-200"
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${available ? "bg-white" : "bg-red-400"}`} />
          {available ? "Available" : "Unavailable"}
        </span>
        <span className="absolute bottom-3 right-3 rounded-full bg-white/95 px-3 py-1 text-sm font-bold text-zinc-900 shadow">
          ${price}
          <span className="text-xs font-medium text-zinc-500">/hr</span>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-semibold leading-tight text-card-foreground">{bikeName}</h3>
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{description}</p>

        <div className="mt-5 grid grid-cols-2 gap-2">
          {specs.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-2.5 rounded-xl bg-muted/60 px-3 py-2">
              <Icon className="h-4 w-4 shrink-0 text-primary" />
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
                <p className="truncate text-sm font-semibold text-card-foreground">{value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-5">
          <span className="flex w-full items-center justify-center rounded-xl bg-foreground py-2.5 text-sm font-semibold text-background transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            View details
          </span>
        </div>
      </div>
    </Link>
  );
};

export default BikeCard;
