
import { Link } from "react-router-dom";

const partners = [
    {
        name: "Toyota",
        image: "/images/partenaires/toyota.webp",
    },
    {
        name: "Samsung",
        image: "/images/partenaires/samsung.webp",
    },
    {
        name: "Moët & Chandon",
        image: "/images/partenaires/moet.webp",
    },
    {
        name: "Johnnie Walker",
        image: "/images/partenaires/walker.webp",
    },
    {
        name: "LG",
        image: "/images/partenaires/lg.webp",
    },
    {
        name: "Bosch",
        image: "/images/partenaires/bosh.webp",
    },
];

export default function Partners() {
    return (
        <section className="relative z-10 -mt-4 overflow-hidden bg-white px-4 pb-7 pt-5 sm:px-6">
            <div className="mx-auto max-w-7xl">

                {/* HEADER */}
                <div className="mb-5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="h-[2px] w-7 rounded-full bg-brand-gold sm:w-10" />

                        <h2 className="text-lg font-extrabold text-brand-navy sm:text-2xl">
                            Nos partenaires
                        </h2>
                    </div>

                    <Link
                        to="/partenaires"
                        className="group flex items-center gap-1 text-[10px] font-bold text-brand-navy transition hover:text-brand-gold sm:text-xs"
                    >
                        Voir plus
                        <span className="transition-transform group-hover:translate-x-1">
                            →
                        </span>
                    </Link>
                </div>

                {/* LOGO MARQUEE */}
                <div
                    className="partners-marquee relative overflow-hidden"
                    aria-label="Nos marques partenaires"
                >
                    {/* DÉGRADÉS LATÉRAUX */}
                    <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent sm:w-16" />

                    <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent sm:w-16" />

                    {/* TRACK ANIMÉ */}
                    <div className="partners-track flex w-max items-center">

                        {[0, 1].map((group) => (
                            <div
                                key={group}
                                className="flex shrink-0 items-center gap-10 pr-10 sm:gap-16 sm:pr-16"
                                aria-hidden={group === 1}
                            >
                                {partners.map((partner) => (
                                    <div
                                        key={`${group}-${partner.name}`}
                                        className="flex h-16 w-24 shrink-0 items-center justify-center sm:h-20 sm:w-32"
                                    >
                                        <img
                                            src={partner.image}
                                            alt={group === 0 ? partner.name : ""}
                                            title={partner.name}
                                            loading="lazy"
                                            draggable="false"
                                            className="max-h-10 max-w-[90px] object-contain opacity-75 grayscale transition-all duration-300 hover:scale-110 hover:opacity-100 hover:grayscale-0 sm:max-h-12 sm:max-w-[115px]"
                                        />
                                    </div>
                                ))}
                            </div>
                        ))}

                    </div>
                </div>

            </div>
        </section>
    );
}
