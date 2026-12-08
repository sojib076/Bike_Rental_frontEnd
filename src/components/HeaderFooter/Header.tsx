import { useEffect, useState } from "react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuLabel } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Link, NavLink } from "react-router-dom";
import { Bike, LayoutDashboard, MenuIcon, Moon, Sun, User } from "lucide-react";
import { useAppSelector } from "@/redux/hooks";
import { cn } from "@/lib/utils";

import LogoutButton from "./logoutButton";

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));

    const { auth } = useAppSelector((state) => state.userAuth);

    const links = auth
        ? [
              { path: "/home", label: "Home" },
              { path: "/allbikes", label: "Bikes" },
              { path: "/about", label: "About" },
              { path: "/dashboard", label: "Dashboard" },
          ]
        : [
              { path: "/home", label: "Home" },
              { path: "/allbikes", label: "Bikes" },
              { path: "/about", label: "About" },
          ];

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const toggleDarkMode = () => {
        const next = document.documentElement.classList.toggle("dark");
        setIsDark(next);
    };

    const navClass = ({ isActive }: { isActive: boolean }) =>
        cn(
            "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
            isActive
                ? "bg-foreground/10 text-foreground"
                : "text-muted-foreground hover:text-foreground"
        );

    return (
        <header
            className={cn(
                "fixed inset-x-0 top-0 z-50 transition-all duration-300",
                scrolled
                    ? "border-b border-border/60 bg-background/75 shadow-soft backdrop-blur-xl"
                    : "border-b border-transparent bg-background/40 backdrop-blur-md"
            )}
        >
            <div className="container flex h-16 items-center justify-between">
                <Link to="/" className="group flex items-center gap-2.5">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-glow transition-transform group-hover:-rotate-6">
                        <Bike className="h-5 w-5" />
                    </span>
                    <span className="font-display text-lg font-bold tracking-tight text-foreground">
                        Okay<span className="text-primary">Bike</span>
                    </span>
                </Link>

                <nav className="hidden items-center gap-1 rounded-full border border-border/60 bg-background/50 p-1 lg:flex">
                    {links.map((link) => (
                        <NavLink key={link.path} to={link.path} className={navClass}>
                            {link.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <button
                        onClick={toggleDarkMode}
                        aria-label="Toggle dark mode"
                        className="grid h-9 w-9 place-items-center rounded-full border border-border/70 text-foreground transition-colors hover:bg-accent"
                    >
                        {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                    </button>

                    {auth ? (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <button className="rounded-full ring-2 ring-transparent transition hover:ring-primary/50">
                                    <Avatar className="h-9 w-9">
                                        <AvatarImage src="/placeholder-user.jpg" alt="User Avatar" />
                                        <AvatarFallback className="bg-primary/15 font-semibold text-primary">
                                            <User className="h-4 w-4" />
                                        </AvatarFallback>
                                    </Avatar>
                                    <span className="sr-only">Toggle user menu</span>
                                </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48 rounded-xl">
                                <DropdownMenuLabel>My account</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <Link to="/dashboard/profile">
                                    <DropdownMenuItem className="cursor-pointer gap-2">
                                        <User className="h-4 w-4" /> Profile
                                    </DropdownMenuItem>
                                </Link>
                                <Link to="/dashboard">
                                    <DropdownMenuItem className="cursor-pointer gap-2">
                                        <LayoutDashboard className="h-4 w-4" /> Dashboard
                                    </DropdownMenuItem>
                                </Link>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="cursor-pointer focus:bg-transparent">
                                    <LogoutButton />
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    ) : (
                        <div className="hidden items-center gap-2 sm:flex">
                            <Link
                                to="/login"
                                className="rounded-full px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                            >
                                Log in
                            </Link>
                            <Link
                                to="/signup"
                                className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow transition hover:brightness-110"
                            >
                                Get started
                            </Link>
                        </div>
                    )}

                    <button
                        className="grid h-9 w-9 place-items-center rounded-full border border-border/70 text-foreground lg:hidden"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        <MenuIcon className="h-4 w-4" />
                        <span className="sr-only">Toggle navigation</span>
                    </button>
                </div>
            </div>

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetContent side="right" className="w-72 bg-background p-6">
                    <div className="mb-8 flex items-center gap-2">
                        <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground">
                            <Bike className="h-5 w-5" />
                        </span>
                        <span className="font-display text-lg font-bold">
                            Okay<span className="text-primary">Bike</span>
                        </span>
                    </div>
                    <div className="grid gap-1">
                        {links.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                onClick={() => setIsOpen(false)}
                                className={({ isActive }) =>
                                    cn(
                                        "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                                        isActive ? "bg-primary/10 text-primary" : "text-foreground hover:bg-accent"
                                    )
                                }
                            >
                                {link.label}
                            </NavLink>
                        ))}
                    </div>
                    {!auth && (
                        <div className="mt-8 grid gap-2">
                            <Link
                                to="/login"
                                onClick={() => setIsOpen(false)}
                                className="rounded-lg border border-border px-4 py-2.5 text-center text-sm font-medium"
                            >
                                Log in
                            </Link>
                            <Link
                                to="/signup"
                                onClick={() => setIsOpen(false)}
                                className="rounded-lg bg-primary px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground"
                            >
                                Get started
                            </Link>
                        </div>
                    )}
                </SheetContent>
            </Sheet>
        </header>
    );
};

export default Header;
