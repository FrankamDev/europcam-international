
import { Link } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";

interface PlaceholderPageProps {
    title: string;
    description: string;
}

export default function PlaceholderPage({
    title,
    description,
}: PlaceholderPageProps) {
    return (
        <section className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-5 py-16">
            <div className="w-full max-w-xl text-center">
                <span className="text-sm font-bold uppercase tracking-wider text-brand-gold">
                    EUROPCAM INTERNATIONAL
                </span>

                <h1 className="mt-4 text-3xl font-extrabold text-brand-navy sm:text-4xl">
                    {title}
                </h1>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                    {description}
                </p>

                <Link
                    to="/"
                    className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-navy px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-blue"
                >
                    <Home size={17} />
                    Retour à l'accueil
                </Link>
            </div>
        </section>
    );
}
