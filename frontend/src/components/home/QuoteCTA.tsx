
import { ArrowRight, FileText } from "lucide-react";
import { Link } from "react-router-dom";

export default function QuoteCTA() {
    return (
        <section className="bg-white px-2 pb-5 sm:px-5 sm:pb-12">
            <div className="mx-auto flex max-w-7xl items-center gap-2 rounded-xl bg-brand-navy p-3 text-white sm:gap-5 sm:rounded-2xl sm:p-7">

                <FileText
                    size={30}
                    strokeWidth={1.7}
                    className="shrink-0 sm:h-12 sm:w-12"
                />

                <div className="min-w-0 flex-1">
                    <h2 className="text-xs font-extrabold sm:text-2xl">
                        Besoin d’un devis ?
                    </h2>

                    <p className="mt-1 text-[8px] leading-tight text-white/80 sm:text-sm sm:leading-6">
                        Parlez-nous de votre projet d’achat, d’importation ou de distribution.
                    </p>
                </div>

                <Link
                    to="/devis"
                    className="inline-flex shrink-0 items-center gap-1 rounded-md bg-brand-gold px-2 py-2 text-[8px] font-bold text-brand-navy transition hover:bg-yellow-400 sm:gap-2 sm:px-5 sm:py-3 sm:text-sm"
                >
                    Demander un devis
                    <ArrowRight size={12} className="sm:h-4 sm:w-4" />
                </Link>

            </div>
        </section>
    );
}
