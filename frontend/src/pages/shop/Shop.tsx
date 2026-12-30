
import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
    Search,
    Heart,
    ShoppingCart,
    SlidersHorizontal,
    X,
    Package,
    RotateCcw,
    ArrowRight,
    Minus,
} from "lucide-react";

import {
    categories,
    products,
    formatPrice,
} from "../../data/catalog";

import { useShopStore } from "../../stores/ShopStore";

type SortOption = "featured" | "price-asc" | "price-desc" | "name-asc";

export default function Shop() {
    const [searchParams, setSearchParams] = useSearchParams();

    const [search, setSearch] = useState(searchParams.get("q") ?? "");
    const [category, setCategory] = useState(
        searchParams.get("categorie") ?? "all"
    );
    const [sort, setSort] = useState<SortOption>("featured");
    const [availability, setAvailability] = useState("all");
    const [maxPrice, setMaxPrice] = useState("");
    const [showFilters, setShowFilters] = useState(false);

    // ZUSTAND STORE
    const addToCart = useShopStore((state) => state.addToCart);
    const updateQuantity = useShopStore((state) => state.updateQuantity);
    const toggleFavorite = useShopStore((state) => state.toggleFavorite);
    const favorites = useShopStore((state) => state.favorites);
    const cart = useShopStore((state) => state.cart);

    // FILTER PRODUCTS
    const filteredProducts = useMemo(() => {
        let result = [...products];

        const keyword = search.trim().toLowerCase();

        if (keyword) {
            result = result.filter((product) =>
                `${product.name} ${product.description} ${product.category}`
                    .toLowerCase()
                    .includes(keyword)
            );
        }

        if (category !== "all") {
            result = result.filter(
                (product) => product.category === category
            );
        }

        if (availability === "available") {
            result = result.filter((product) => product.inStock);
        }

        if (availability === "quote") {
            result = result.filter((product) => product.requiresQuote);
        }

        if (maxPrice !== "") {
            result = result.filter(
                (product) =>
                    product.price !== null &&
                    product.price <= Number(maxPrice)
            );
        }

        switch (sort) {
            case "price-asc":
                result.sort(
                    (a, b) =>
                        (a.price ?? Number.MAX_SAFE_INTEGER) -
                        (b.price ?? Number.MAX_SAFE_INTEGER)
                );
                break;

            case "price-desc":
                result.sort(
                    (a, b) => (b.price ?? -1) - (a.price ?? -1)
                );
                break;

            case "name-asc":
                result.sort((a, b) =>
                    a.name.localeCompare(b.name, "fr")
                );
                break;

            default:
                result.sort(
                    (a, b) =>
                        Number(b.featured) - Number(a.featured)
                );
        }

        return result;
    }, [search, category, availability, maxPrice, sort]);

    // UPDATE CATEGORY
    const updateCategory = (value: string) => {
        setCategory(value);

        const params = new URLSearchParams(searchParams);

        if (value === "all") {
            params.delete("categorie");
        } else {
            params.set("categorie", value);
        }

        setSearchParams(params, { replace: true });
    };

    // UPDATE SEARCH
    const updateSearch = (value: string) => {
        setSearch(value);

        const params = new URLSearchParams(searchParams);

        if (value.trim()) {
            params.set("q", value);
        } else {
            params.delete("q");
        }

        setSearchParams(params, { replace: true });
    };

    // RESET FILTERS
    const resetFilters = () => {
        setSearch("");
        setCategory("all");
        setAvailability("all");
        setMaxPrice("");
        setSort("featured");
        setSearchParams({});
    };

    const activeFilters =
        Number(category !== "all") +
        Number(availability !== "all") +
        Number(maxPrice !== "");

    return (
        <main className="min-h-screen bg-white text-[#222]">

            {/* PAGE HEADER */}
            <div className="border-b border-gray-200 bg-[#f7f8fa]">
                <div className="mx-auto max-w-[1440px] px-3 py-4 sm:px-5">
                    <div className="mb-3 text-[11px] text-gray-500">
                        <Link to="/" className="hover:text-brand-blue">
                            Accueil
                        </Link>

                        <span className="mx-2">›</span>

                        <span className="font-semibold text-gray-700">
                            Boutique
                        </span>
                    </div>

                    <h1 className="text-[19px] font-bold text-brand-navy sm:text-[22px]">
                        Notre boutique
                    </h1>

                    <p className="mt-1 text-[12px] text-gray-500">
                        Découvrez notre sélection de produits EUROPCAM.
                    </p>
                </div>
            </div>

            <div className="mx-auto max-w-[1440px] px-3 py-4 sm:px-5">

                {/* SEARCH */}
                <div className="mb-4 flex gap-2">
                    <div className="relative min-w-0 flex-1">
                        <Search
                            size={16}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            type="search"
                            value={search}
                            onChange={(e) => updateSearch(e.target.value)}
                            placeholder="Rechercher dans la boutique..."
                            className="h-10 w-full border border-gray-300 bg-white pl-9 pr-3 text-[12px] outline-none focus:border-brand-blue"
                        />
                    </div>

                    <button
                        type="button"
                        onClick={() => setShowFilters(!showFilters)}
                        aria-expanded={showFilters}
                        className="flex h-10 shrink-0 items-center gap-2 border border-gray-300 bg-white px-3 text-[11px] font-semibold text-gray-700 lg:hidden"
                    >
                        <SlidersHorizontal size={14} />
                        Filtres

                        {activeFilters > 0 && (
                            <span className="text-brand-blue">
                                ({activeFilters})
                            </span>
                        )}
                    </button>
                </div>

                {/* CATEGORIES */}
                <div className="mb-5 border-b border-gray-200 pb-3">
                    <div className="mb-2 text-[12px] font-bold text-gray-800">
                        Catégories
                    </div>

                    <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                        <button
                            type="button"
                            onClick={() => updateCategory("all")}
                            className={`shrink-0 border px-3 py-2 text-[11px] ${category === "all"
                                    ? "border-brand-navy bg-brand-navy text-white"
                                    : "border-gray-200 bg-white text-gray-600 hover:border-brand-blue"
                                }`}
                        >
                            Tous les produits
                        </button>

                        {categories.map((item) => (
                            <button
                                type="button"
                                key={item.id}
                                onClick={() => updateCategory(item.slug)}
                                className={`shrink-0 border px-3 py-2 text-[11px] ${category === item.slug
                                        ? "border-brand-navy bg-brand-navy text-white"
                                        : "border-gray-200 bg-white text-gray-600 hover:border-brand-blue"
                                    }`}
                            >
                                {item.name}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-[205px_minmax(0,1fr)]">

                    {/* DESKTOP FILTERS */}
                    <aside className="hidden lg:block">
                        <div className="border border-gray-200 bg-white p-3">
                            <div className="mb-4 flex items-center justify-between">
                                <h2 className="text-[13px] font-bold">
                                    Filtrer les résultats
                                </h2>

                                <SlidersHorizontal size={15} />
                            </div>

                            <div className="mb-5 border-b border-gray-100 pb-4">
                                <h3 className="mb-3 text-[11px] font-bold">
                                    Disponibilité
                                </h3>

                                {[
                                    ["all", "Tous"],
                                    ["available", "En stock"],
                                    ["quote", "Sur devis"],
                                ].map(([value, label]) => (
                                    <label
                                        key={value}
                                        className="mb-2 flex cursor-pointer items-center gap-2 text-[11px] text-gray-600"
                                    >
                                        <input
                                            type="radio"
                                            name="availability"
                                            checked={availability === value}
                                            onChange={() =>
                                                setAvailability(value)
                                            }
                                            className="accent-brand-blue"
                                        />

                                        {label}
                                    </label>
                                ))}
                            </div>

                            <div className="mb-4">
                                <h3 className="mb-2 text-[11px] font-bold">
                                    Prix maximum
                                </h3>

                                <input
                                    type="number"
                                    min="0"
                                    value={maxPrice}
                                    onChange={(e) =>
                                        setMaxPrice(e.target.value)
                                    }
                                    placeholder="Ex : 100000"
                                    className="h-9 w-full border border-gray-300 px-2 text-[11px] outline-none focus:border-brand-blue"
                                />

                                <span className="mt-1 block text-[10px] text-gray-400">
                                    Montant en FCFA
                                </span>
                            </div>

                            <button
                                type="button"
                                onClick={resetFilters}
                                className="flex items-center gap-2 text-[11px] font-semibold text-brand-blue hover:underline"
                            >
                                <RotateCcw size={12} />
                                Réinitialiser
                            </button>
                        </div>
                    </aside>

                    {/* PRODUCTS */}
                    <section className="min-w-0">

                        {/* MOBILE FILTERS */}
                        {showFilters && (
                            <div className="mb-4 border border-gray-200 bg-[#fafafa] p-3 lg:hidden">
                                <div className="mb-3 flex items-center justify-between">
                                    <h3 className="text-[12px] font-bold">
                                        Filtrer les produits
                                    </h3>

                                    <button
                                        type="button"
                                        onClick={() => setShowFilters(false)}
                                        aria-label="Fermer les filtres"
                                    >
                                        <X size={17} />
                                    </button>
                                </div>

                                <label className="mb-3 block text-[11px]">
                                    Disponibilité

                                    <select
                                        value={availability}
                                        onChange={(e) =>
                                            setAvailability(e.target.value)
                                        }
                                        className="mt-1 h-9 w-full border border-gray-300 bg-white px-2 text-[11px]"
                                    >
                                        <option value="all">
                                            Tous les produits
                                        </option>

                                        <option value="available">
                                            En stock
                                        </option>

                                        <option value="quote">
                                            Sur devis
                                        </option>
                                    </select>
                                </label>

                                <label className="mb-3 block text-[11px]">
                                    Prix maximum (FCFA)

                                    <input
                                        type="number"
                                        min="0"
                                        value={maxPrice}
                                        onChange={(e) =>
                                            setMaxPrice(e.target.value)
                                        }
                                        placeholder="Ex : 100000"
                                        className="mt-1 h-9 w-full border border-gray-300 bg-white px-2 text-[11px]"
                                    />
                                </label>

                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        onClick={resetFilters}
                                        className="h-9 flex-1 border border-gray-300 text-[11px]"
                                    >
                                        Réinitialiser
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setShowFilters(false)}
                                        className="h-9 flex-1 bg-brand-navy text-[11px] font-semibold text-white"
                                    >
                                        Appliquer
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* TOOLBAR */}
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-3">
                            <div className="text-[11px] text-gray-600">
                                <strong className="text-gray-900">
                                    {filteredProducts.length}
                                </strong>{" "}
                                résultats
                            </div>

                            <label className="flex items-center gap-2 text-[11px] text-gray-600">
                                Trier par

                                <select
                                    value={sort}
                                    onChange={(e) =>
                                        setSort(e.target.value as SortOption)
                                    }
                                    className="h-8 max-w-[155px] border border-gray-300 bg-white px-2 text-[11px] text-gray-700 outline-none"
                                >
                                    <option value="featured">
                                        Pertinence
                                    </option>

                                    <option value="price-asc">
                                        Prix croissant
                                    </option>

                                    <option value="price-desc">
                                        Prix décroissant
                                    </option>

                                    <option value="name-asc">
                                        Nom du produit
                                    </option>
                                </select>
                            </label>
                        </div>

                        {/* PRODUCT GRID */}
                        {filteredProducts.length > 0 ? (
                            <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
                                {filteredProducts.map((product) => {
                                    const favorite = favorites.includes(
                                        product.id
                                    );

                                    const cartItem = cart.find(
                                        (item) =>
                                            item.productId === product.id
                                    );

                                    const cartQuantity =
                                        cartItem?.quantity ?? 0;

                                    return (
                                        <article
                                            key={product.id}
                                            className="group relative min-w-0 border border-gray-200 bg-white transition hover:border-gray-400 hover:shadow-sm"
                                        >
                                            {/* PRODUCT IMAGE */}
                                            <div className="relative aspect-square overflow-hidden bg-[#f7f7f7]">
                                                <Link
                                                    to={`/produit/${product.slug}`}
                                                >
                                                    <img
                                                        src={product.image}
                                                        alt={product.name}
                                                        loading="lazy"
                                                        className="h-full w-full object-contain p-2 transition duration-300 group-hover:scale-[1.03]"
                                                    />
                                                </Link>

                                                {product.featured && (
                                                    <span className="absolute left-0 top-2 bg-brand-gold px-2 py-1 text-[9px] font-semibold text-white">
                                                        En vedette
                                                    </span>
                                                )}

                                                {/* FAVORITES */}
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        toggleFavorite(product.id)
                                                    }
                                                    aria-label={
                                                        favorite
                                                            ? "Retirer des favoris"
                                                            : "Ajouter aux favoris"
                                                    }
                                                    aria-pressed={favorite}
                                                    className={`absolute right-2 top-2 flex h-7 w-7 items-center justify-center border border-gray-200 bg-white ${favorite
                                                            ? "text-red-500"
                                                            : "text-gray-400 hover:text-red-500"
                                                        }`}
                                                >
                                                    <Heart
                                                        size={14}
                                                        fill={
                                                            favorite
                                                                ? "currentColor"
                                                                : "none"
                                                        }
                                                    />
                                                </button>
                                            </div>

                                            {/* PRODUCT INFORMATION */}
                                            <div className="p-2.5">
                                                <div className="mb-1 truncate text-[9px] font-semibold uppercase tracking-wide text-brand-blue">
                                                    {categories.find(
                                                        (item) =>
                                                            item.slug === product.category
                                                    )?.name ?? product.category}
                                                </div>

                                                <Link
                                                    to={`/produit/${product.slug}`}
                                                    className="line-clamp-2 min-h-[34px] text-[11px] font-medium leading-[17px] text-[#222] hover:text-brand-blue"
                                                >
                                                    {product.name}
                                                </Link>

                                                {/* PRICE */}
                                                <div className="mt-2">
                                                    {product.requiresQuote ? (
                                                        <p className="text-[12px] font-bold text-brand-navy">
                                                            Prix sur devis
                                                        </p>
                                                    ) : product.price !== null ? (
                                                        <p className="text-[12px] font-bold text-brand-navy">
                                                            {formatPrice(product.price)}
                                                        </p>
                                                    ) : (
                                                        <p className="text-[11px] font-semibold text-gray-500">
                                                            Nous consulter
                                                        </p>
                                                    )}
                                                </div>

                                                {/* AVAILABILITY */}
                                                <div className="mt-1 min-h-[15px]">
                                                    {product.inStock ? (
                                                        <span className="text-[10px] text-green-700">
                                                            En stock
                                                        </span>
                                                    ) : product.requiresQuote ? (
                                                        <span className="text-[10px] text-gray-500">
                                                            Disponible sur demande
                                                        </span>
                                                    ) : (
                                                        <span className="text-[10px] text-red-600">
                                                            Indisponible
                                                        </span>
                                                    )}
                                                </div>

                                                {/* CART ACTIONS */}
                                                <div className="mt-3">
                                                    {product.requiresQuote ? (
                                                        <Link
                                                            to={`/devis?produit=${product.slug}`}
                                                            className="flex h-8 w-full items-center justify-center border border-brand-navy text-[10px] font-semibold text-brand-navy hover:bg-brand-navy hover:text-white"
                                                        >
                                                            Demander un devis
                                                        </Link>
                                                    ) : (
                                                        <div className="flex h-8 w-full">
                                                            {cartQuantity > 0 && (
                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        updateQuantity(
                                                                            product.id,
                                                                            cartQuantity - 1
                                                                        )
                                                                    }
                                                                    aria-label="Retirer une unité"
                                                                    className="flex w-8 shrink-0 items-center justify-center border border-gray-300 bg-gray-50 hover:bg-gray-100"
                                                                >
                                                                    <Minus size={13} />
                                                                </button>
                                                            )}

                                                            <button
                                                                type="button"
                                                                disabled={!product.inStock}
                                                                onClick={() =>
                                                                    addToCart(product.id)
                                                                }
                                                                className={`flex min-w-0 flex-1 items-center justify-center gap-1 px-1 text-[10px] font-semibold ${cartQuantity > 0
                                                                        ? "bg-[#e7f3e8] text-green-800 hover:bg-[#d7ebda]"
                                                                        : "bg-[#f0c14b] text-[#222] hover:bg-[#e6b638]"
                                                                    } disabled:cursor-not-allowed disabled:opacity-50`}
                                                            >
                                                                <ShoppingCart size={13} />

                                                                {cartQuantity > 0
                                                                    ? `Dans le panier (${cartQuantity})`
                                                                    : "Ajouter au panier"}
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="border border-gray-200 py-14 text-center">
                                <Package
                                    size={28}
                                    className="mx-auto mb-3 text-gray-400"
                                />

                                <h3 className="text-[14px] font-bold text-gray-800">
                                    Aucun produit trouvé
                                </h3>

                                <p className="mt-1 text-[11px] text-gray-500">
                                    Essayez de modifier votre recherche ou vos filtres.
                                </p>

                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    className="mt-4 text-[11px] font-semibold text-brand-blue hover:underline"
                                >
                                    Réinitialiser les filtres
                                </button>
                            </div>
                        )}

                        {/* QUOTE SECTION */}
                        <div className="mt-8 border border-gray-200 bg-[#f8f8f8] p-4 sm:flex sm:items-center sm:justify-between">
                            <div>
                                <h3 className="text-[13px] font-bold text-brand-navy">
                                    Vous ne trouvez pas votre produit ?
                                </h3>

                                <p className="mt-1 text-[11px] text-gray-500">
                                    Contactez notre équipe pour une recherche personnalisée.
                                </p>
                            </div>

                            <Link
                                to="/devis"
                                className="mt-3 inline-flex h-9 items-center justify-center gap-2 bg-brand-navy px-4 text-[11px] font-semibold text-white hover:bg-brand-blue sm:mt-0"
                            >
                                Demander un devis
                                <ArrowRight size={13} />
                            </Link>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}
