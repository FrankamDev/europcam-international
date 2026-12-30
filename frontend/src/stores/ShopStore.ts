
// import { create } from "zustand";
// import { persist, createJSONStorage } from "zustand/middleware";

// export interface CartItem {
//     productId: number;
//     quantity: number;
// }

// interface ShopState {
//     cart: CartItem[];
//     favorites: number[];

//     // Panier
//     addToCart: (productId: number) => void;
//     removeFromCart: (productId: number) => void;
//     updateQuantity: (productId: number, quantity: number) => void;
//     clearCart: () => void;

//     // Favoris
//     toggleFavorite: (productId: number) => void;
//     isFavorite: (productId: number) => boolean;

//     // Calculs
//     getCartCount: () => number;
// }

// export const useShopStore = create<ShopState>()(
//     persist(
//         (set, get) => ({
//             cart: [],
//             favorites: [],

//             addToCart: (productId) => {
//                 set((state) => {
//                     const existingItem = state.cart.find(
//                         (item) => item.productId === productId
//                     );

//                     if (existingItem) {
//                         return {
//                             cart: state.cart.map((item) =>
//                                 item.productId === productId
//                                     ? {
//                                         ...item,
//                                         quantity: item.quantity + 1,
//                                     }
//                                     : item
//                             ),
//                         };
//                     }

//                     return {
//                         cart: [
//                             ...state.cart,
//                             {
//                                 productId,
//                                 quantity: 1,
//                             },
//                         ],
//                     };
//                 });
//             },

//             removeFromCart: (productId) => {
//                 set((state) => ({
//                     cart: state.cart.filter(
//                         (item) => item.productId !== productId
//                     ),
//                 }));
//             },

//             updateQuantity: (productId, quantity) => {
//                 if (quantity <= 0) {
//                     get().removeFromCart(productId);
//                     return;
//                 }

//                 set((state) => ({
//                     cart: state.cart.map((item) =>
//                         item.productId === productId
//                             ? { ...item, quantity }
//                             : item
//                     ),
//                 }));
//             },

//             clearCart: () => {
//                 set({ cart: [] });
//             },

//             toggleFavorite: (productId) => {
//                 set((state) => ({
//                     favorites: state.favorites.includes(productId)
//                         ? state.favorites.filter((id) => id !== productId)
//                         : [...state.favorites, productId],
//                 }));
//             },

//             isFavorite: (productId) => {
//                 return get().favorites.includes(productId);
//             },

//             getCartCount: () => {
//                 return get().cart.reduce(
//                     (total, item) => total + item.quantity,
//                     0
//                 );
//             },
//         }),
//         {
//             name: "europcam-shop-storage",
//             storage: createJSONStorage(() => localStorage),
//             partialize: (state) => ({
//                 cart: state.cart,
//                 favorites: state.favorites,
//             }),
//         }
//     )
// );



import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import {
    products as initialProducts,
    type Product,
} from "../data/catalog";

export interface CartItem {
    productId: number;
    quantity: number;
}

interface ShopState {
    // Données globales
    products: Product[];
    cart: CartItem[];
    favorites: number[];

    // Gestion des produits
    addProduct: (product: Product) => void;
    updateProduct: (
        productId: number,
        updates: Partial<Omit<Product, "id">>
    ) => void;
    removeProduct: (productId: number) => void;

    // Gestion du panier
    addToCart: (productId: number) => void;
    removeFromCart: (productId: number) => void;
    updateQuantity: (productId: number, quantity: number) => void;
    clearCart: () => void;

    // Gestion des favoris
    toggleFavorite: (productId: number) => void;
    isFavorite: (productId: number) => boolean;

    // Calculs
    getCartCount: () => number;
}

export const useShopStore = create<ShopState>()(
    persist(
        (set, get) => ({
            // État initial
            products: initialProducts,
            cart: [],
            favorites: [],

            // =========================
            // PRODUITS
            // =========================

            addProduct: (product) => {
                set((state) => {
                    if (
                        state.products.some(
                            (item) => item.id === product.id
                        )
                    ) {
                        return state;
                    }

                    return {
                        products: [...state.products, product],
                    };
                });
            },

            updateProduct: (productId, updates) => {
                set((state) => ({
                    products: state.products.map((product) =>
                        product.id === productId
                            ? { ...product, ...updates, id: product.id }
                            : product
                    ),
                }));
            },

            removeProduct: (productId) => {
                set((state) => ({
                    products: state.products.filter(
                        (product) => product.id !== productId
                    ),
                    cart: state.cart.filter(
                        (item) => item.productId !== productId
                    ),
                    favorites: state.favorites.filter(
                        (id) => id !== productId
                    ),
                }));
            },

            // =========================
            // PANIER
            // =========================

            addToCart: (productId) => {
                set((state) => {
                    const product = state.products.find(
                        (item) => item.id === productId
                    );

                    if (!product || !product.inStock) {
                        return state;
                    }

                    const existingItem = state.cart.find(
                        (item) => item.productId === productId
                    );

                    if (existingItem) {
                        return {
                            cart: state.cart.map((item) =>
                                item.productId === productId
                                    ? {
                                        ...item,
                                        quantity: item.quantity + 1,
                                    }
                                    : item
                            ),
                        };
                    }

                    return {
                        cart: [
                            ...state.cart,
                            {
                                productId,
                                quantity: 1,
                            },
                        ],
                    };
                });
            },

            removeFromCart: (productId) => {
                set((state) => ({
                    cart: state.cart.filter(
                        (item) => item.productId !== productId
                    ),
                }));
            },

            updateQuantity: (productId, quantity) => {
                if (quantity <= 0) {
                    get().removeFromCart(productId);
                    return;
                }

                set((state) => ({
                    cart: state.cart.map((item) =>
                        item.productId === productId
                            ? { ...item, quantity }
                            : item
                    ),
                }));
            },

            clearCart: () => {
                set({ cart: [] });
            },

            // =========================
            // FAVORIS
            // =========================

            toggleFavorite: (productId) => {
                set((state) => ({
                    favorites: state.favorites.includes(productId)
                        ? state.favorites.filter(
                            (id) => id !== productId
                        )
                        : [...state.favorites, productId],
                }));
            },

            isFavorite: (productId) => {
                return get().favorites.includes(productId);
            },

            // =========================
            // CALCULS
            // =========================

            getCartCount: () => {
                return get().cart.reduce(
                    (total, item) => total + item.quantity,
                    0
                );
            },
        }),
        {
            name: "europcam-shop-storage",
            storage: createJSONStorage(() => localStorage),

            partialize: (state) => ({
                products: state.products,
                cart: state.cart,
                favorites: state.favorites,
            }),
        }
    )
);
