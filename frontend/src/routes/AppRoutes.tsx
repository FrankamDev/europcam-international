
import { Routes, Route, Navigate } from "react-router-dom";

import ScrollToTop from "../components/routing/ScrollToTop";


import Home from "../pages/home/Home";
import Shop from "../pages/shop/Shop";
import CategoriesPage from "../pages/categories/CategoriesPage";
import ProductDetails from "../pages/products/ProductDetails";
import Services from "../pages/services/Services";
import About from "../pages/about/About";
import Contact from "../pages/contact/Contact";

import Account from "../pages/account/Account";
import Login from "../pages/auth/Login";

import NotFound from "../pages/errors/NotFound";
import MainLayout from "../layout/MainLayout";

import Privacy from "../pages/legal/Privacy";
import Terms from "../pages/legal/Terms";
import QuoteRequest from "../pages/quotes/QuotRequest";
import Cart from "../pages/cart/cart";
import WhatsAppAssistant from "../components/common/WhatsAppAssistant";

export default function AppRoutes() {
    return (
        <>
            <ScrollToTop />

            <Routes>
                <Route element={<MainLayout />}>
                    <Route path="/" element={<Home />} />

                    <Route path="/boutique" element={<Shop />} />
                    <Route path="/categories" element={<CategoriesPage />} />
                    <Route path="/produit/:id" element={<ProductDetails />} />

                    <Route path="/services" element={<Services />} />
                    <Route path="/a-propos" element={<About />} />
                    <Route path="/contact" element={<Contact />} />

                    <Route path="/devis" element={<QuoteRequest />} />

                    <Route path="/compte" element={<Account />} />
                    <Route path="/connexion" element={<Login />} />
                    <Route path="/panier" element={<Cart />} />

                    <Route path="/confidentialite" element={<Privacy />} />
                    <Route path="/conditions-generales" element={<Terms />} />

                    <Route
                        path="/login"
                        element={<Navigate to="/connexion" replace />}
                    />

                    <Route path="*" element={<NotFound />} />
                </Route>
            </Routes>

            {/* Assistant disponible sur toutes les pages */}
            <WhatsAppAssistant />
        </>
    );
}
