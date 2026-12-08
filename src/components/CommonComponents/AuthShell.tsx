import { ReactNode } from "react";
import { Bike, CheckCircle2 } from "lucide-react";

type AuthShellProps = {
    title: string;
    subtitle: string;
    footer?: ReactNode;
    children: ReactNode;
};

const perks = ["100+ bikes ready to ride", "Transparent hourly pricing", "Insured, serviced fleet"];

const AuthShell = ({ title, subtitle, footer, children }: AuthShellProps) => {
    return (
        <div className="grid min-h-screen bg-background lg:grid-cols-2">
            <div className="relative hidden overflow-hidden bg-zinc-950 lg:block">
                <img
                    src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1400&q=80"
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                <div className="relative flex h-full flex-col justify-end p-14 text-white">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-orange-500">
                        <Bike className="h-6 w-6" />
                    </span>
                    <h2 className="mt-6 max-w-md font-display text-4xl font-bold leading-tight">
                        Your next ride is a few clicks away.
                    </h2>
                    <ul className="mt-8 space-y-3 text-zinc-300">
                        {perks.map((p) => (
                            <li key={p} className="flex items-center gap-3">
                                <CheckCircle2 className="h-5 w-5 text-orange-400" /> {p}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="flex items-center justify-center px-5 pb-12 pt-28">
                <div className="w-full max-w-md">
                    <h1 className="font-display text-3xl font-bold">{title}</h1>
                    <p className="mt-2 text-muted-foreground">{subtitle}</p>
                    <div className="mt-8">{children}</div>
                    {footer && <p className="mt-8 text-center text-sm text-muted-foreground">{footer}</p>}
                </div>
            </div>
        </div>
    );
};

export default AuthShell;
