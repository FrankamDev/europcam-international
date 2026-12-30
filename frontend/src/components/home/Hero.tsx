
import { useState } from "react";
import { ArrowRight, ShoppingCart, FileText } from "lucide-react";
import { Link } from "react-router-dom";

const slides = [
    {
        eyebrow: "Commerce · Import-Export · Distribution",
        title: "EUROPCAM INTERNATIONAL",
        description:
            "Votre partenaire de confiance pour le commerce général, l’import-export, la distribution, le négoce automobile et les vins & spiritueux.",
        image: "/images/hero.jpg",
    },
    {
        eyebrow: "Une ouverture sur le monde",
        title: "Vos échanges commerciaux, simplifiés.",
        description:
            "Découvrez nos solutions d'approvisionnement et de distribution.",
        image: "/images/hero.jpg",
    },
    {
        eyebrow: "Votre partenaire commercial",
        title: "Des opportunités sans frontières.",
        description:
            "Nous vous accompagnons dans vos projets d'achat et d'import-export.",
        image: "/images/hero.jpg",
    },
];

export default function Hero() {
    const [activeSlide, setActiveSlide] = useState(0);
    const slide = slides[activeSlide];

    return (
        <section className="relative isolate aspect-[3/2] w-full overflow-hidden bg-[#062653] text-white sm:aspect-[16/7] lg:aspect-auto lg:min-h-[440px]">

            {/* IMAGE DE FOND */}
            <img
                key={slide.image}
                src={slide.image}
                alt=""
                aria-hidden="true"
                fetchPriority="high"
                className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
            />

            {/* DÉGRADÉ POUR LA LISIBILITÉ */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#031b3f]/95 via-[#031b3f]/75 to-transparent" />

            {/* CONTENU */}
            <div className="relative mx-auto flex h-full max-w-7xl items-center px-3 sm:px-6 lg:px-10">
                <div className="w-[62%] sm:w-[58%] lg:w-[52%]">

                    {/* SURTITRE */}
                    <p className="mb-2 text-[9px] font-semibold leading-tight text-white sm:mb-4 sm:text-sm">
                        {slide.eyebrow}
                    </p>

                    {/* PETIT TRAIT DORÉ */}
                    <div className="mb-2 h-[3px] w-7 rounded-full bg-brand-gold sm:mb-4 sm:h-1 sm:w-12" />

                    {/* TITRE */}
                    <h1 className="text-[clamp(19px,6vw,25px)] font-extrabold uppercase leading-[1.05] tracking-tight sm:max-w-lg sm:text-4xl lg:text-5xl">
                        {slide.title}
                    </h1>

                    {/* DESCRIPTION */}
                    <p className="mt-2 max-w-[340px] text-[9px] font-medium leading-[1.4] text-white/95 sm:mt-4 sm:text-sm sm:leading-6 lg:text-base">
                        {slide.description}
                    </p>

                    {/* BOUTONS */}
                    <div className="mt-3 flex flex-col items-start gap-2 sm:mt-6 sm:flex-row sm:gap-3">

                        <Link
                            to="/boutique"
                            className="inline-flex min-h-7 items-center justify-center gap-1.5 rounded-md bg-brand-gold px-2.5 py-1.5 text-[9px] font-bold text-brand-navy shadow-md transition hover:bg-yellow-400 sm:min-h-12 sm:gap-2 sm:px-4 sm:text-sm"
                        >
                            <ShoppingCart size={13} className="shrink-0 sm:h-4 sm:w-4" />
                            <span>Découvrir nos produits</span>
                            <ArrowRight size={13} className="shrink-0 sm:h-4 sm:w-4" />
                        </Link>

                        <Link
                            to="/devis"
                            className="inline-flex min-h-7 items-center justify-center gap-1.5 rounded-md bg-white px-2.5 py-1.5 text-[9px] font-bold text-brand-navy shadow-md transition hover:bg-slate-100 sm:min-h-12 sm:gap-2 sm:px-4 sm:text-sm"
                        >
                            <FileText size={13} className="shrink-0 sm:h-4 sm:w-4" />
                            Demander un devis
                        </Link>

                    </div>

                    {/* INDICATEURS DU SLIDER */}
                    <div className="mt-3 flex items-center gap-2 sm:mt-7 sm:gap-3">
                        {slides.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveSlide(index)}
                                aria-label={`Afficher la diapositive ${index + 1}`}
                                aria-current={activeSlide === index ? "true" : undefined}
                                className={`h-2 rounded-full transition-all sm:h-3 ${activeSlide === index
                                        ? "w-5 bg-brand-gold sm:w-7"
                                        : "w-2 bg-white sm:w-3"
                                    }`}
                            />
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}
