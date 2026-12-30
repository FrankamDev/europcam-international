
import { useState } from "react";
import {
    ArrowRight,
    Heart,
    ShoppingCart,
} from "lucide-react";
import { Link } from "react-router-dom";

const products = [
    {
        id: 1,
        name: "Moët & Chandon Brut Impérial 75 cl",
        price: 42000,
        image: "/images/products/champagne.jpg",
        inStock: true,
        quote: false,
    },
    {
        id: 2,
        name: "Johnnie Walker Black Label 70 cl",
        price: 28500,
        image: "/images/products/black.jpg",
        inStock: true,
        quote: false,
    },
    {
        id: 3,
        name: 'Smart TV Samsung 55" 4K UHD',
        price: 295000,
        image: "/images/products/ecran.jpg",
        inStock: true,
        quote: false,
    },
    {
        id: 4,
        name: "Toyota Land Cruiser Prado",
        price: null,
        image: "/images/products/toyota-prado.jpg",
        inStock: false,
        quote: true,
    },
];

const formatPrice = (price: number) =>
    new Intl.NumberFormat("fr-FR").format(price) + " FCFA";

export default function PopularProducts() {
    const [favorites, setFavorites] = useState<number[]>([]);
    const [cart, setCart] = useState<number[]>([]);

    const toggleFavorite = (id: number) => {
        setFavorites((current) =>
            current.includes(id)
                ? current.filter((item) => item !== id)
                : [...current, id]
        );
    };

    const addToCart = (id: number) => {
        setCart((current) =>
            current.includes(id) ? current : [...current, id]
        );
    };

    return (
        <section className="bg-white px-4 pb-10 pt-5 sm:px-6">
            <div className="mx-auto max-w-7xl">

                {/* EN-TÊTE */}
                <div className="mb-5 flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="h-[2px] w-6 bg-brand-gold sm:w-9" />

                            <h2 className="text-lg font-extrabold text-brand-navy sm:text-2xl">
                                Produits populaires
                            </h2>

                            <span className="h-[2px] w-6 bg-brand-gold sm:w-9" />
                        </div>

                        <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                            Découvrez notre sélection de produits.
                        </p>
                    </div>

                    <Link
                        to="/boutique"
                        className="flex shrink-0 items-center gap-1 text-[10px] font-bold text-brand-navy transition hover:text-brand-gold sm:text-xs"
                    >
                        Voir plus
                        <ArrowRight size={15} />
                    </Link>
                </div>

                {/* LISTE HORIZONTALE */}
                <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-4 sm:overflow-visible">
                    {products.map((product) => {
                        const isFavorite = favorites.includes(product.id);
                        const isAdded = cart.includes(product.id);

                        return (
                            <article
                                key={product.id}
                                className="relative flex w-[190px] shrink-0 snap-start flex-col rounded-xl border border-slate-200 bg-white p-2.5 shadow-sm transition hover:shadow-md sm:w-auto"
                            >
                                {/* FAVORIS */}
                                <button
                                    type="button"
                                    onClick={() => toggleFavorite(product.id)}
                                    aria-label="Ajouter aux favoris"
                                    className="absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm hover:text-red-500"
                                >
                                    <Heart
                                        size={15}
                                        fill={isFavorite ? "currentColor" : "none"}
                                        className={isFavorite ? "text-red-500" : ""}
                                    />
                                </button>

                                {/* IMAGE */}
                                <Link
                                    to={`/produit/${product.id}`}
                                    className="flex h-32 items-center justify-center overflow-hidden"
                                >
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        loading="lazy"
                                        className="h-full w-full object-contain p-2 transition duration-300 hover:scale-105"
                                    />
                                </Link>

                                {/* INFORMATIONS */}
                                <div className="mt-2 flex flex-1 flex-col">
                                    <Link to={`/produit/${product.id}`}>
                                        <h3 className="line-clamp-2 min-h-8 text-[10px] font-bold leading-tight text-slate-800 sm:text-xs">
                                            {product.name}
                                        </h3>
                                    </Link>

                                    <div className="mt-2 flex items-center justify-between gap-1">
                                        {product.quote ? (
                                            <span className="rounded bg-brand-gold px-2 py-1 text-[9px] font-bold text-white">
                                                Sur devis
                                            </span>
                                        ) : (
                                            <span className="text-[11px] font-extrabold text-brand-gold sm:text-sm">
                                                {formatPrice(product.price!)}
                                            </span>
                                        )}

                                        {product.inStock && (
                                            <span className="rounded bg-green-100 px-1.5 py-1 text-[9px] font-semibold text-green-700">
                                                En stock
                                            </span>
                                        )}
                                    </div>

                                    {/* ACTION */}
                                    {product.quote ? (
                                        <Link
                                            to="/devis"
                                            className="mt-3 flex min-h-8 items-center justify-center gap-1 rounded-md bg-brand-gold px-2 text-[10px] font-bold text-brand-navy hover:bg-yellow-400"
                                        >
                                            Demander un devis
                                            <ArrowRight size={13} />
                                        </Link>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={() => addToCart(product.id)}
                                            className={`mt-3 flex min-h-8 items-center justify-center gap-1 rounded-md px-2 text-[10px] font-bold text-white transition ${isAdded
                                                    ? "bg-green-600"
                                                    : "bg-brand-navy hover:bg-brand-blue"
                                                }`}
                                        >
                                            <ShoppingCart size={13} />
                                            {isAdded ? "Ajouté au panier" : "Ajouter au panier"}
                                        </button>
                                    )}
                                </div>
                            </article>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}
