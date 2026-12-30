import { useState } from "react";
import {
    MapPin,
    Phone,
    Mail,

    ArrowRight,
    Send,
    Globe,
} from "lucide-react";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { BsYoutube } from "react-icons/bs";
import { useShopStore } from "../stores/ShopStore";

const company = {
    name: "EUROPCAM INTERNATIONAL",
    description:
    "Votre partenaire de confiance pour le commerce général, l'import-export, la distribution, le négoce automobile et les vins & spiritueux.",
    address: "Yaoundé, Cameroun",
    phone: "+237 6 90 461 830",
    email: "contact@europcam.com",
};

const navigation = [
    { label: "Accueil", path: "/" },
    { label: "Boutique", path: "/boutique" },
    { label: "Nos services", path: "/services" },
    { label: "À propos", path: "/a-propos" },
    { label: "Contact", path: "/contact" },
];

const categories = [
    { label: "Automobile", path: "/boutique?categorie=automobile" },
    { label: "Vins & Spiritueux", path: "/boutique?categorie=vins-spiritueux" },
    { label: "Import-Export", path: "/boutique?categorie=import-export" },
    { label: "Distribution", path: "/boutique?categorie=distribution" },
];

export default function Footer() {
    const [email, setEmail] = useState("");

    const addToCart = useShopStore((state) => state.addToCart);
    function handleNewsletter(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!email.trim()) return;

        // À connecter ultérieurement à l'API Laravel.
        alert("Merci ! Votre inscription sera bientôt prise en compte.");
        setEmail("");
    }

    return (
        <footer className="bg-[#061D43] text-white">

            {/* NEWSLETTER */}
            <div className="border-b border-white/10">
                <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:py-10">
                    <div>
                        <h2 className="text-xl font-extrabold sm:text-2xl">
                            Restez informé avec EUROPCAM
                        </h2>
                        <p className="mt-2 text-sm text-white/65">
                            Recevez nos nouveautés et actualités commerciales.
                        </p>
                    </div>

                    <form
                        onSubmit={handleNewsletter}
                        className="flex w-full max-w-md gap-2"
                    >
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="Votre adresse e-mail"
                            className="min-w-0 flex-1 rounded-lg border border-white/15 bg-white px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-brand-gold"
                        />

                        <button
                            type="submit"
                            aria-label="S'inscrire à la newsletter"
                            className="flex shrink-0 items-center justify-center gap-2 rounded-lg bg-brand-gold px-4 py-3 text-sm font-bold text-brand-navy transition hover:bg-yellow-400"
                        >
                            <Send size={17} />
                            <span className="hidden sm:inline">S'inscrire</span>
                        </button>
                    </form>
                </div>
            </div>

            {/* FOOTER CONTENT */}
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-9 px-5 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12 lg:py-14">

                {/* COMPANY */}
                <div>
                    <Link to="/" className="inline-block rounded-lg bg-white p-2">
                        <img
                            src="/images/logo.png"
                            alt="EUROPCAM INTERNATIONAL"
                            className="h-12 w-auto object-contain"
                        />
                    </Link>

                    <p className="mt-5 text-sm leading-7 text-white/65">
                        {company.description}
                    </p>

                    <div className="mt-5 flex items-center gap-3">
                        <a
                            href="#"
                            aria-label="Facebook"
                            className="rounded-lg border border-white/15 p-2.5 transition hover:border-brand-gold hover:text-brand-gold"
                        >
                            <FaFacebook size={18} />
                        </a>

                        <a
                            href="#"
                            aria-label="Instagram"
                            className="rounded-lg border border-white/15 p-2.5 transition hover:border-brand-gold hover:text-brand-gold"
                        >
                            <FaInstagram size={18} />
                        </a>

                        <a
                            href="/"
                            aria-label="LinkedIn"
                            className="rounded-lg border border-white/15 p-2.5 transition hover:border-brand-gold hover:text-brand-gold"
                        >
                            <FaLinkedin size={18} />
                        </a>

                        <a
                            href="#"
                            aria-label="YouTube"
                            className="rounded-lg border border-white/15 p-2.5 transition hover:border-brand-gold hover:text-brand-gold"
                        >
                            <BsYoutube size={18} />
                        </a>
                    </div>
                </div>

                {/* NAVIGATION */}
                <div>
                    <h3 className="mb-5 text-base font-bold text-brand-gold">
                        Navigation
                    </h3>

                    <ul className="space-y-3">
                        {navigation.map((item) => (
                            <li key={item.path}>
                                <Link
                                    to={item.path}
                                    className="group flex items-center gap-2 text-sm text-white/65 transition hover:text-brand-gold"
                                >
                                    <ArrowRight
                                        size={14}
                                        className="transition group-hover:translate-x-1"
                                    />
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* CATEGORIES */}
                <div>
                    <h3 className="mb-5 text-base font-bold text-brand-gold">
                        Nos activités
                    </h3>

                    <ul className="space-y-3">
                        {categories.map((category) => (
                            <li key={category.label}>
                                <Link
                                    to={category.path}
                                    className="text-sm text-white/65 transition hover:text-brand-gold"
                                >
                                    {category.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* CONTACT */}
                <div>
                    <h3 className="mb-5 text-base font-bold text-brand-gold">
                        Contactez-nous
                    </h3>

                    <div className="space-y-4">
                        <div className="flex items-start gap-3 text-sm text-white/65">
                            <MapPin size={19} className="mt-0.5 shrink-0 text-brand-gold" />
                            <span>{company.address}</span>
                        </div>

                        <a
                            href={`tel:${company.phone.replaceAll(" ", "")}`}
                            className="flex items-center gap-3 text-sm text-white/65 transition hover:text-brand-gold"
                        >
                            <Phone size={19} className="shrink-0 text-brand-gold" />
                            {company.phone}
                        </a>

                        <a
                            href={`mailto:${company.email}`}
                            className="flex items-center gap-3 break-all text-sm text-white/65 transition hover:text-brand-gold"
                        >
                            <Mail size={19} className="shrink-0 text-brand-gold" />
                            {company.email}
                        </a>

                        <div className="flex items-center gap-3 text-sm text-white/65">
                            <Globe size={19} className="shrink-0 text-brand-gold" />
                            Commerce international
                        </div>
                    </div>
                </div>
            </div>


            <div className="border-t border-white/10">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-5 text-center sm:flex-row sm:text-left">
                    <p className="text-xs text-white/50">
                        © {new Date().getFullYear()} EUROPCAM INTERNATIONAL. Tous droits réservés.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 text-xs text-white/50">
                        <Link to="/confidentialite" className="transition hover:text-brand-gold">
                            Confidentialité
                        </Link>
                        <Link to="/conditions-generales" className="transition hover:text-brand-gold">
                            Conditions générales
                        </Link>
                    </div>
                </div>
            </div>

            

            <button onClick={() => addToCart(3)} className="fixed bottom-5 right-5 rounded-full bg-brand-gold px-4 py-2 text-sm font-bold text-brand-navy transition hover:bg-yellow-400">
                Ajouter au panier
            </button>
        </footer>
    );
}





