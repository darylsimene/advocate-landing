import { NavLink } from "react-router-dom";
import Button from "./Button";

const navItems = [
    { label: "About Us", href: "/about" },
    { label: "Industries", href: "/#industries" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Resources", href: "/#resources" },
    { label: "Solutions", href: "/#solutions" },
];

function cn(...classes: Array<string | false | undefined>) {
    return classes.filter(Boolean).join(" ");
}

export default function Navbar() {
    return (
        <header className="relative z-10 mx-auto flex h-24 max-w-7xl items-center justify-between px-8">
            <a href="/" className="font-heading text-h4 text-[#ffe6a7]">
                Advocate.
            </a>

            <nav className="flex items-center gap-12">
                {navItems.map(({ label, href }) => (
                    <NavLink
                        key={label}
                        to={href}
                        className={({ isActive }) =>
                            cn(
                                "font-heading text-h5 transition duration-150 active:scale-95",
                                isActive
                                    ? "text-highlight [text-shadow:1px_1px_7px_rgba(255,122,55,0.8)]"
                                    : "text-inverse hover:text-highlight hover:[text-shadow:1px_1px_7px_rgba(255,122,55,0.8)]",
                            )
                        }
                    >
                        {label}
                    </NavLink>
                ))}
            </nav>

            <div className="hidden items-center gap-5 md:flex">
                <Button variant="primary" size="small">
                    Partner With Us
                </Button>

                <Button variant="ghost" size="small">
                    Apply
                </Button>
            </div>
        </header>
    );
}
