
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
    return (
        <section className="flex min-h-[70vh] flex-col items-center justify-center bg-slate-50 px-5 text-center">
            <h1 className="text-8xl font-black text-brand-navy">404</h1>

            <h2 className="mt-4 text-2xl font-bold text-slate-800">
                Page introuvable
            </h2>

            <p className="mt-3 text-sm text-slate-500">
                La page que vous recherchez n'existe pas ou a été déplacée.
            </p>

            <Link
                to="/"
                className="mt-7 inline-flex items-center gap-2 rounded-lg bg-brand-gold px-5 py-3 text-sm font-bold text-brand-navy"
            >
                <ArrowLeft size={17} />
                Retour à l'accueil
            </Link>
        </section>
    );
}
