
import { useState } from "react";
import {
    Search,
    ShoppingCart,
    UserRound,
    Menu,
    X,
    MapPin,
    Phone,
    Mail,
} from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";

const navigation = [
    { label: "Accueil", path: "/" },
    { label: "Boutique", path: "/boutique" },
    { label: "Nos services", path: "/services" },
    { label: "À propos", path: "/a-propos" },
    { label: "Contact", path: "/contact" },
];

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [search, setSearch] = useState("");

    const navigate = useNavigate();

    function handleSearch(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const query = search.trim();

        if (!query) return;

        navigate(`/boutique?q=${encodeURIComponent(query)}`);

        setSearchOpen(false);
        setSearch("");
        setMenuOpen(false);
    }

    return (
        <header className="sticky top-0 z-50 bg-white shadow-sm">

            {/* BARRE SUPÉRIEURE */}
            <div className="bg-brand-navy px-3 py-2 text-[10px] text-white sm:text-xs">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        <span className="flex items-center gap-1">
                            <MapPin size={13} />
                            Yaoundé, Cameroun
                        </span>

                        <a href="tel:+237690461830" className="flex items-center gap-1">
                            <Phone size={13} />
                            +237 6 90 461 830
                        </a>

                        <a
                            href="mailto:contact@europcam.com"
                            className="hidden items-center gap-1 sm:flex"
                        >
                            <Mail size={13} />
                            contact@europcam.com
                        </a>
                    </div>

                    <span>🇫🇷 FR</span>
                </div>
            </div>

            {/* NAVIGATION */}
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-5">

                <Link to="/" className="shrink-0">
                    <img
                        src="/images/logo.png"
                        alt="EUROPCAM INTERNATIONAL"
                        className="h-10 w-auto object-contain sm:h-14"
                    />
                </Link>

                <nav className="hidden items-center gap-7 lg:flex">
                    {navigation.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `border-b-2 py-3 text-sm font-semibold transition ${isActive
                                    ? "border-brand-gold text-brand-navy"
                                    : "border-transparent text-slate-700 hover:text-brand-gold"
                                }`
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                {/* ACTIONS */}
                <div className="flex items-center gap-3 text-brand-navy sm:gap-5">

                    <button
                        type="button"
                        onClick={() => {
                            setSearchOpen((current) => !current);
                            setMenuOpen(false);
                        }}
                        aria-label="Ouvrir la recherche"
                        aria-expanded={searchOpen}
                        className="transition hover:text-brand-gold"
                    >
                        {searchOpen ? <X size={22} /> : <Search size={22} />}
                    </button>

                    <Link
                        to="/compte"
                        aria-label="Mon compte"
                        className="transition hover:text-brand-gold"
                    >
                        <UserRound size={23} />
                    </Link>

                    <Link
                        to="/panier"
                        aria-label="Mon panier"
                        className="transition hover:text-brand-gold"
                    >
                        <ShoppingCart size={24} />
                    </Link>

                    <button
                        type="button"
                        onClick={() => {
                            setMenuOpen((current) => !current);
                            setSearchOpen(false);
                        }}
                        aria-label="Ouvrir le menu"
                        className="lg:hidden"
                    >
                        {menuOpen ? <X size={25} /> : <Menu size={25} />}
                    </button>
                </div>
            </div>

            {/* BARRE DE RECHERCHE */}
            {searchOpen && (
                <div className="border-t border-slate-100 bg-white px-4 py-4 shadow-md">
                    <form
                        onSubmit={handleSearch}
                        className="mx-auto flex max-w-3xl gap-2"
                    >
                        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-slate-200 px-3 focus-within:border-brand-gold">
                            <Search size={19} className="shrink-0 text-slate-400" />

                            <input
                                type="search"
                                autoFocus
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Rechercher un produit, une catégorie..."
                                className="w-full min-w-0 py-3 text-sm text-slate-800 outline-none"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={!search.trim()}
                            className="rounded-lg bg-brand-gold px-5 text-sm font-bold text-brand-navy transition hover:bg-yellow-400 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Rechercher
                        </button>
                    </form>
                </div>
            )}

            {/* MENU MOBILE */}
            {menuOpen && (
                <nav className="border-t border-slate-100 bg-white px-5 py-3 lg:hidden">
                    {navigation.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={() => setMenuOpen(false)}
                            className={({ isActive }) =>
                                `block border-b border-slate-100 py-4 text-sm font-semibold ${isActive ? "text-brand-gold" : "text-brand-navy"
                                }`
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}

                    <Link
                        to="/compte"
                        onClick={() => setMenuOpen(false)}
                        className="block py-4 text-sm font-semibold text-brand-navy"
                    >
                        Mon compte
                    </Link>
                </nav>
            )}
        </header>
    );
}
