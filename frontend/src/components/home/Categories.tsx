
import { ArrowRight, CarFront, Wine, ShoppingBasket, Ship } from "lucide-react";
import { Link } from "react-router-dom";

const categories = [
    {
        id: 1,
        name: "Automobile",
        description: "Véhicules neufs & d'occasion, importation et négoce.",
        image: "/images/categories/prado.jpg",
        icon: CarFront,
        path: "/boutique?categorie=automobile",
    },
    {
        id: 2,
        name: "Vins et spiritueux",
        description: "Champagnes, vins, whiskys, liqueurs et plus.",
        image: "/images/categories/vin.jpg",
        icon: Wine,
        path: "/boutique?categorie=vins-spiritueux",
    },
    {
        id: 3,
        name: "Commerce général",
        description: "Produits de consommation, équipements et fournitures.",
        image: "/images/categories/menager.jpg",
        icon: ShoppingBasket,
        path: "/boutique?categorie=commerce-general",
    },
    {
        id: 4,
        name: "Import-export & distribution",
        description: "Négoce, représentation de fabricants et distribution.",
        image: "/images/categories/conteneurs.jpg",
        icon: Ship,
        path: "/boutique?categorie=import-export",
    },
];

export default function Categories() {
    return (
        <section className="bg-white px-4 py-8 sm:px-6">
            <div className="mx-auto max-w-7xl">

                {/* EN-TÊTE */}
                <div className="mb-5 flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="h-[2px] w-6 bg-brand-gold sm:w-9" />
                            <h2 className="text-lg font-extrabold text-brand-navy sm:text-2xl">
                                Nos catégories
                            </h2>
                            <span className="h-[2px] w-6 bg-brand-gold sm:w-9" />
                        </div>

                        <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                            Découvrez notre large gamme de produits et services.
                        </p>
                    </div>

                    <Link
                        to="/categories"
                        className="flex shrink-0 items-center gap-1 text-[10px] font-bold text-brand-navy transition hover:text-brand-gold sm:text-xs"
                    >
                        Voir plus
                        <ArrowRight size={15} />
                    </Link>
                </div>

                {/* LISTE HORIZONTALE */}
                <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-4 sm:overflow-visible">
                    {categories.map((category) => {
                        const Icon = category.icon;

                        return (
                            <Link
                                key={category.id}
                                to={category.path}
                                className="group w-[190px] shrink-0 snap-start overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:w-auto"
                            >
                                <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                                    <img
                                        src={category.image}
                                        alt={category.name}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                    />
                                </div>

                                <div className="flex min-h-[72px] items-center gap-2 p-2.5">
                                    <Icon
                                        size={21}
                                        className="shrink-0 text-brand-gold"
                                    />

                                    <div className="min-w-0 flex-1">
                                        <h3 className="text-[11px] font-extrabold leading-tight text-brand-navy sm:text-xs">
                                            {category.name}
                                        </h3>

                                        <p className="mt-1 line-clamp-2 text-[9px] leading-tight text-slate-500">
                                            {category.description}
                                        </p>
                                    </div>

                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-gold text-white">
                                        <ArrowRight size={13} />
                                    </span>
                                </div>
                            </Link>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}
