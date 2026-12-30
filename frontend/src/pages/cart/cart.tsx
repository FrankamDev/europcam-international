
import { Link } from "react-router-dom";
import {
    ShoppingBag,
    ShoppingCart,
    Plus,
    Minus,
    Trash2,
    ArrowLeft,
    ArrowRight,
    ShieldCheck,
    Truck,
    Package,
} from "lucide-react";

import { products, formatPrice } from "../../data/catalog";
import { useShopStore } from "../../stores/shopStore";

export default function Cart() {
    const cart = useShopStore((state) => state.cart);
    const updateQuantity = useShopStore((state) => state.updateQuantity);
    const removeFromCart = useShopStore((state) => state.removeFromCart);
    const clearCart = useShopStore((state) => state.clearCart);

    const cartItems = cart
        .map((item) => {
            const product = products.find(
                (product) => product.id === item.productId
            );

            if (!product) return null;

            return {
                ...item,
                product,
                subtotal: (product.price ?? 0) * item.quantity,
            };
        })
        .filter((item) => item !== null);

    const totalQuantity = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const subtotal = cartItems.reduce(
        (total, item) => total + item.subtotal,
        0
    );

    const total = subtotal;

    if (cartItems.length === 0) {
        return (
            <main className="min-h-[65vh] bg-white px-3 py-12 sm:px-5">
                <div className="mx-auto max-w-[900px]">
                    <div className="border border-gray-200 bg-white p-6 text-center sm:p-12">
                        <ShoppingBag
                            size={42}
                            className="mx-auto mb-4 text-gray-300"
                        />

                        <h1 className="text-[19px] font-bold text-brand-navy">
                            Votre panier est vide
                        </h1>

                        <p className="mx-auto mt-2 max-w-sm text-[12px] leading-6 text-gray-500">
                            Vous n'avez pas encore ajouté de produits.
                            Découvrez notre catalogue et trouvez ce dont
                            vous avez besoin.
                        </p>

                        <Link
                            to="/boutique"
                            className="mt-6 inline-flex h-10 items-center justify-center gap-2 bg-brand-navy px-5 text-[11px] font-semibold text-white hover:bg-brand-blue"
                        >
                            <ShoppingCart size={14} />
                            Découvrir la boutique
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-[#f7f8fa] pb-12 text-[#222]">

            {/* HEADER */}
            <div className="border-b border-gray-200 bg-white">
                <div className="mx-auto max-w-[1250px] px-3 py-4 sm:px-5">
                    <div className="mb-2 text-[10px] text-gray-500">
                        <Link to="/" className="hover:text-brand-blue">
                            Accueil
                        </Link>
                        <span className="mx-2">›</span>
                        <span>Panier</span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                        <h1 className="text-[19px] font-bold text-brand-navy">
                            Mon panier
                            <span className="ml-2 text-[12px] font-normal text-gray-500">
                                ({totalQuantity} article{totalQuantity > 1 ? "s" : ""})
                            </span>
                        </h1>

                        <Link
                            to="/boutique"
                            className="hidden items-center gap-1 text-[11px] font-semibold text-brand-blue hover:underline sm:flex"
                        >
                            Continuer mes achats
                            <ArrowRight size={13} />
                        </Link>
                    </div>
                </div>
            </div>

            <div className="mx-auto grid max-w-[1250px] gap-5 px-3 py-5 sm:px-5 lg:grid-cols-[1fr_310px]">

                {/* CART PRODUCTS */}
                <section className="min-w-0">
                    <div className="border border-gray-200 bg-white">

                        <div className="flex items-center justify-between border-b border-gray-200 px-3 py-3 sm:px-4">
                            <h2 className="text-[12px] font-bold text-gray-800">
                                Articles dans votre panier
                            </h2>

                            <button
                                type="button"
                                onClick={clearCart}
                                className="text-[10px] font-semibold text-red-600 hover:underline"
                            >
                                Vider le panier
                            </button>
                        </div>

                        <div className="divide-y divide-gray-200">
                            {cartItems.map((item) => (
                                <article
                                    key={item.productId}
                                    className="flex gap-3 p-3 sm:gap-4 sm:p-4"
                                >
                                    {/* IMAGE */}
                                    <Link
                                        to={`/produit/${item.product.slug}`}
                                        className="h-24 w-24 shrink-0 border border-gray-100 bg-[#f8f8f8] sm:h-28 sm:w-28"
                                    >
                                        <img
                                            src={item.product.image}
                                            alt={item.product.name}
                                            className="h-full w-full object-contain p-2"
                                        />
                                    </Link>

                                    {/* INFORMATION */}
                                    <div className="flex min-w-0 flex-1 flex-col">
                                        <Link
                                            to={`/produit/${item.product.slug}`}
                                            className="line-clamp-2 text-[12px] font-semibold leading-5 text-gray-800 hover:text-brand-blue"
                                        >
                                            {item.product.name}
                                        </Link>

                                        <p className="mt-1 text-[10px] text-green-700">
                                            {item.product.inStock
                                                ? "En stock"
                                                : "Disponibilité à confirmer"}
                                        </p>

                                        <p className="mt-2 text-[12px] font-bold text-brand-navy">
                                            {formatPrice(item.product.price ?? 0)}
                                        </p>

                                        <div className="mt-auto flex flex-wrap items-center gap-3 pt-3">
                                            {/* QUANTITY */}
                                            <div className="flex h-8 items-center border border-gray-300">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.productId,
                                                            item.quantity - 1
                                                        )
                                                    }
                                                    aria-label="Diminuer la quantité"
                                                    className="flex h-full w-8 items-center justify-center hover:bg-gray-100"
                                                >
                                                    <Minus size={12} />
                                                </button>

                                                <span className="flex h-full min-w-8 items-center justify-center border-x border-gray-300 px-2 text-[11px] font-semibold">
                                                    {item.quantity}
                                                </span>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.productId,
                                                            item.quantity + 1
                                                        )
                                                    }
                                                    disabled={item.quantity >= 99}
                                                    aria-label="Augmenter la quantité"
                                                    className="flex h-full w-8 items-center justify-center hover:bg-gray-100 disabled:opacity-40"
                                                >
                                                    <Plus size={12} />
                                                </button>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    removeFromCart(item.productId)
                                                }
                                                className="flex items-center gap-1 text-[10px] text-gray-500 hover:text-red-600"
                                            >
                                                <Trash2 size={12} />
                                                Supprimer
                                            </button>
                                        </div>
                                    </div>

                                    {/* SUBTOTAL */}
                                    <div className="hidden shrink-0 text-right sm:block">
                                        <p className="text-[10px] text-gray-500">
                                            Sous-total
                                        </p>
                                        <p className="mt-1 text-[12px] font-bold text-brand-navy">
                                            {formatPrice(item.subtotal)}
                                        </p>
                                    </div>
                                </article>
                            ))}
                        </div>

                        <div className="border-t border-gray-200 px-3 py-3 sm:px-4">
                            <Link
                                to="/boutique"
                                className="inline-flex items-center gap-2 text-[11px] font-semibold text-brand-blue hover:underline"
                            >
                                <ArrowLeft size={13} />
                                Continuer mes achats
                            </Link>
                        </div>
                    </div>
                </section>

                {/* ORDER SUMMARY */}
                <aside>
                    <div className="border border-gray-200 bg-white p-4">
                        <h2 className="mb-4 text-[13px] font-bold text-brand-navy">
                            Récapitulatif de commande
                        </h2>

                        <div className="space-y-3 border-b border-gray-200 pb-4 text-[11px]">
                            <div className="flex justify-between gap-3">
                                <span className="text-gray-500">
                                    Articles ({totalQuantity})
                                </span>
                                <span className="font-semibold">
                                    {formatPrice(subtotal)}
                                </span>
                            </div>

                            <div className="flex justify-between gap-3">
                                <span className="text-gray-500">
                                    Livraison
                                </span>
                                <span className="text-gray-500">
                                    À confirmer
                                </span>
                            </div>
                        </div>

                        <div className="flex items-center justify-between py-4">
                            <span className="text-[12px] font-bold">
                                Total estimé
                            </span>

                            <span className="text-[15px] font-bold text-brand-navy">
                                {formatPrice(total)}
                            </span>
                        </div>

                        <p className="mb-3 text-[10px] leading-5 text-gray-500">
                            Les frais de livraison seront communiqués
                            avant la confirmation de votre commande.
                        </p>

                        <Link
                            to="/devis?type=commande"
                            className="flex h-10 w-full items-center justify-center gap-2 bg-[#f0c14b] text-[11px] font-bold text-[#222] hover:bg-[#e6b638]"
                        >
                            Passer à la commande
                            <ArrowRight size={14} />
                        </Link>

                        <div className="mt-4 flex items-start gap-2 border-t border-gray-100 pt-4">
                            <ShieldCheck
                                size={16}
                                className="shrink-0 text-green-700"
                            />
                            <p className="text-[10px] leading-5 text-gray-500">
                                Vos articles sont conservés dans votre
                                navigateur grâce à la sauvegarde locale.
                            </p>
                        </div>
                    </div>

                    {/* DELIVERY INFO */}
                    <div className="mt-3 border border-gray-200 bg-white p-3">
                        <div className="flex items-start gap-3">
                            <Truck
                                size={17}
                                className="shrink-0 text-brand-blue"
                            />
                            <div>
                                <p className="text-[11px] font-semibold">
                                    Informations de livraison
                                </p>
                                <p className="mt-1 text-[10px] leading-5 text-gray-500">
                                    Les modalités de livraison seront
                                    définies avec notre équipe.
                                </p>
                            </div>
                        </div>

                        <div className="mt-3 flex items-start gap-3 border-t border-gray-100 pt-3">
                            <Package
                                size={17}
                                className="shrink-0 text-brand-blue"
                            />
                            <div>
                                <p className="text-[11px] font-semibold">
                                    Besoin d'assistance ?
                                </p>
                                <Link
                                    to="/contact"
                                    className="mt-1 block text-[10px] text-brand-blue hover:underline"
                                >
                                    Contacter notre équipe
                                </Link>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </main>
    );
}
