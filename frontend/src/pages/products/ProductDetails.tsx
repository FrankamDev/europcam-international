
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    Heart,
    ShoppingCart,
    Minus,
    Plus,
    Check,
    Truck,
    ShieldCheck,
    Package,
    ArrowLeft,
    ChevronRight,
    MessageCircle,
} from "lucide-react";

import { products, categories, formatPrice } from "../../data/catalog";
import { useShopStore } from "../../stores/ShopStore";


export default function ProductDetails() {
    const { id } = useParams();

    const product = products.find(
        (item) => item.slug === id || String(item.id) === id
    );

    const [quantity, setQuantity] = useState(1);
    const [added, setAdded] = useState(false);

    const addToCart = useShopStore((state) => state.addToCart);
    const toggleFavorite = useShopStore((state) => state.toggleFavorite);
    const favorites = useShopStore((state) => state.favorites);

    if (!product) {
        return (
            <main className="min-h-[60vh] bg-white px-4 py-16 text-center">
                <Package size={35} className="mx-auto mb-4 text-gray-400" />

                <h1 className="text-lg font-bold text-brand-navy">
                    Produit introuvable
                </h1>

                <p className="mt-2 text-xs text-gray-500">
                    Ce produit n'existe pas ou n'est plus disponible.
                </p>

                <Link
                    to="/boutique"
                    className="mt-5 inline-flex items-center gap-2 bg-brand-navy px-4 py-2.5 text-xs font-semibold text-white hover:bg-brand-blue"
                >
                    <ArrowLeft size={14} />
                    Retour à la boutique
                </Link>
            </main>
        );
    }

    const category = categories.find(
        (item) => item.slug === product.category
    );

    const isFavorite = favorites.includes(product.id);

    const similarProducts = products
        .filter(
            (item) =>
                item.category === product.category &&
                item.id !== product.id
        )
        .slice(0, 4);

    const handleAddToCart = () => {
        if (!product.inStock || product.requiresQuote) return;

        for (let index = 0; index < quantity; index++) {
            addToCart(product.id);
        }

        setAdded(true);

        window.setTimeout(() => {
            setAdded(false);
        }, 2500);
    };

    const increaseQuantity = () => {
        setQuantity((current) => Math.min(current + 1, 99));
    };

    const decreaseQuantity = () => {
        setQuantity((current) => Math.max(current - 1, 1));
    };

    return (
        <main className="min-h-screen bg-white text-[#222]">

            {/* BREADCRUMB */}
            <div className="border-b border-gray-200 bg-[#f7f8fa]">
                <div className="mx-auto max-w-[1300px] px-3 py-3 sm:px-5">
                    <div className="flex flex-wrap items-center gap-2 text-[10px] text-gray-500">
                        <Link to="/" className="hover:text-brand-blue">
                            Accueil
                        </Link>

                        <ChevronRight size={12} />

                        <Link to="/boutique" className="hover:text-brand-blue">
                            Boutique
                        </Link>

                        <ChevronRight size={12} />

                        {category && (
                            <>
                                <Link
                                    to={`/boutique?categorie=${category.slug}`}
                                    className="hover:text-brand-blue"
                                >
                                    {category.name}
                                </Link>

                                <ChevronRight size={12} />
                            </>
                        )}

                        <span className="font-semibold text-gray-700">
                            {product.name}
                        </span>
                    </div>
                </div>
            </div>

            {/* PRODUCT DETAILS */}
            <section className="mx-auto max-w-[1300px] px-3 py-5 sm:px-5 sm:py-8">
                <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr_280px] lg:gap-8">

                    {/* PRODUCT IMAGE */}
                    <div>
                        <div className="relative flex aspect-square items-center justify-center border border-gray-200 bg-[#f8f8f8]">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="h-full w-full object-contain p-5 sm:p-8"
                            />

                            {product.featured && (
                                <span className="absolute left-3 top-3 bg-brand-gold px-2 py-1 text-[10px] font-semibold text-white">
                                    Produit sélectionné
                                </span>
                            )}
                        </div>

                        <div className="mt-2 text-[10px] text-gray-400">
                            Image illustrative du produit
                        </div>
                    </div>

                    {/* PRODUCT INFORMATION */}
                    <div className="min-w-0">
                        {category && (
                            <Link
                                to={`/boutique?categorie=${category.slug}`}
                                className="text-[10px] font-semibold uppercase tracking-wide text-brand-blue hover:underline"
                            >
                                {category.name}
                            </Link>
                        )}

                        <h1 className="mt-2 text-[18px] font-bold leading-7 text-brand-navy sm:text-[21px]">
                            {product.name}
                        </h1>

                        <div className="my-4 border-b border-gray-200 pb-4">
                            <div className="mb-2 text-[11px] text-gray-500">
                                Prix de vente
                            </div>

                            {product.requiresQuote ? (
                                <div className="text-[17px] font-bold text-brand-navy">
                                    Prix sur devis
                                </div>
                            ) : product.price !== null ? (
                                <div className="text-[21px] font-bold text-brand-navy">
                                    {formatPrice(product.price)}
                                </div>
                            ) : (
                                <div className="text-sm font-semibold text-gray-600">
                                    Nous consulter
                                </div>
                            )}
                        </div>

                        {/* AVAILABILITY */}
                        <div className="mb-5">
                            {product.inStock ? (
                                <div className="flex items-center gap-2 text-[11px] font-semibold text-green-700">
                                    <Check size={14} />
                                    Disponible en stock
                                </div>
                            ) : product.requiresQuote ? (
                                <div className="text-[11px] font-semibold text-brand-blue">
                                    Disponible sur demande
                                </div>
                            ) : (
                                <div className="text-[11px] font-semibold text-red-600">
                                    Actuellement indisponible
                                </div>
                            )}
                        </div>

                        {/* DESCRIPTION */}
                        <div className="mb-5">
                            <h2 className="mb-2 text-[12px] font-bold text-gray-800">
                                Description du produit
                            </h2>

                            <p className="text-[12px] leading-6 text-gray-600">
                                {product.description}
                            </p>
                        </div>

                        {/* QUANTITY */}
                        {product.inStock && !product.requiresQuote && (
                            <div className="mb-5">
                                <label className="mb-2 block text-[11px] font-semibold text-gray-700">
                                    Quantité
                                </label>

                                <div className="flex h-9 w-[115px] items-center border border-gray-300">
                                    <button
                                        type="button"
                                        onClick={decreaseQuantity}
                                        disabled={quantity <= 1}
                                        aria-label="Diminuer la quantité"
                                        className="flex h-full flex-1 items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-40"
                                    >
                                        <Minus size={13} />
                                    </button>

                                    <span className="flex h-full w-10 items-center justify-center border-x border-gray-300 text-[12px] font-semibold">
                                        {quantity}
                                    </span>

                                    <button
                                        type="button"
                                        onClick={increaseQuantity}
                                        disabled={quantity >= 99}
                                        aria-label="Augmenter la quantité"
                                        className="flex h-full flex-1 items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-40"
                                    >
                                        <Plus size={13} />
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* ACTIONS */}
                        <div className="flex flex-col gap-2 sm:flex-row">
                            {product.requiresQuote ? (
                                <Link
                                    to={`/devis?produit=${product.slug}`}
                                    className="flex h-10 flex-1 items-center justify-center gap-2 bg-brand-navy px-4 text-[11px] font-semibold text-white hover:bg-brand-blue"
                                >
                                    <MessageCircle size={15} />
                                    Demander un devis
                                </Link>
                            ) : (
                                <button
                                    type="button"
                                    onClick={handleAddToCart}
                                    disabled={!product.inStock}
                                    className="flex h-10 flex-1 items-center justify-center gap-2 bg-[#f0c14b] px-4 text-[11px] font-semibold text-[#222] hover:bg-[#e6b638] disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <ShoppingCart size={15} />
                                    {added
                                        ? "Ajouté au panier"
                                        : "Ajouter au panier"}
                                </button>
                            )}

                            <button
                                type="button"
                                onClick={() => toggleFavorite(product.id)}
                                className={`flex h-10 items-center justify-center gap-2 border border-gray-300 px-4 text-[11px] font-semibold hover:bg-gray-50 ${isFavorite
                                    ? "text-red-500"
                                    : "text-gray-600"
                                    }`}
                            >
                                <Heart
                                    size={15}
                                    fill={isFavorite ? "currentColor" : "none"}
                                />
                                Favoris
                            </button>
                        </div>

                        {added && (
                            <div className="mt-3 border border-green-200 bg-green-50 p-3 text-[11px] text-green-800">
                                Produit ajouté au panier. Quantité : {quantity}.
                                <Link
                                    to="/panier"
                                    className="ml-2 font-bold underline"
                                >
                                    Voir mon panier
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* PURCHASE INFORMATION */}
                    <aside>
                        <div className="border border-gray-200 p-4">
                            <h2 className="mb-4 text-[12px] font-bold text-brand-navy">
                                Informations de commande
                            </h2>

                            <div className="space-y-4">
                                <div className="flex gap-3">
                                    <Truck
                                        size={18}
                                        className="shrink-0 text-brand-blue"
                                    />

                                    <div>
                                        <p className="text-[11px] font-semibold">
                                            Livraison
                                        </p>
                                        <p className="mt-1 text-[10px] leading-5 text-gray-500">
                                            Les modalités et frais de livraison
                                            sont confirmés lors de la commande.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <ShieldCheck
                                        size={18}
                                        className="shrink-0 text-brand-blue"
                                    />

                                    <div>
                                        <p className="text-[11px] font-semibold">
                                            Service client
                                        </p>
                                        <p className="mt-1 text-[10px] leading-5 text-gray-500">
                                            Notre équipe vous accompagne
                                            pour vos commandes.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <Package
                                        size={18}
                                        className="shrink-0 text-brand-blue"
                                    />

                                    <div>
                                        <p className="text-[11px] font-semibold">
                                            Commande
                                        </p>
                                        <p className="mt-1 text-[10px] leading-5 text-gray-500">
                                            Contactez-nous pour toute
                                            information complémentaire.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-5 border-t border-gray-200 pt-4">
                                <Link
                                    to="/contact"
                                    className="block text-center text-[11px] font-semibold text-brand-blue hover:underline"
                                >
                                    Contacter EUROPCAM
                                </Link>
                            </div>
                        </div>
                    </aside>
                </div>
            </section>

            {/* SIMILAR PRODUCTS */}
            {similarProducts.length > 0 && (
                <section className="mx-auto max-w-[1300px] border-t border-gray-200 px-3 py-7 sm:px-5">
                    <div className="mb-4 flex items-center justify-between">
                        <div>
                            <h2 className="text-[15px] font-bold text-brand-navy">
                                Produits similaires
                            </h2>
                            <p className="mt-1 text-[10px] text-gray-500">
                                Découvrez également ces produits.
                            </p>
                        </div>

                        <Link
                            to={`/boutique?categorie=${product.category}`}
                            className="text-[10px] font-semibold text-brand-blue hover:underline"
                        >
                            Voir tout
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                        {similarProducts.map((item) => (
                            <Link
                                key={item.id}
                                to={`/produit/${item.slug}`}
                                className="border border-gray-200 p-2 transition hover:border-gray-400"
                            >
                                <div className="aspect-square bg-[#f7f7f7]">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        loading="lazy"
                                        className="h-full w-full object-contain p-2"
                                    />
                                </div>

                                <h3 className="mt-2 line-clamp-2 text-[11px] leading-4 text-gray-700">
                                    {item.name}
                                </h3>

                                <p className="mt-2 text-[11px] font-bold text-brand-navy">
                                    {item.requiresQuote
                                        ? "Prix sur devis"
                                        : item.price !== null
                                            ? formatPrice(item.price)
                                            : "Nous consulter"}
                                </p>
                            </Link>
                        ))}
                    </div>
                </section>
            )}
        </main>
    );
}
