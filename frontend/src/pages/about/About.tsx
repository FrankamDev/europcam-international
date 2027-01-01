
import { Link } from "react-router-dom";
import {
    ArrowRight,
    Globe2,
    Handshake,
    Target,
    ShieldCheck,
    CarFront,
    Package,
    Wine,
} from "lucide-react";

const activities = [
    {
        icon: CarFront,
        title: "Négoce automobile",
        description:
            "Recherche, achat et accompagnement dans les projets d'acquisition de véhicules.",
    },
    {
        icon: Globe2,
        title: "Import-export",
        description:
            "Mise en relation commerciale et solutions d'approvisionnement entre l'Europe et l'Afrique.",
    },
    {
        icon: Package,
        title: "Commerce général",
        description:
            "Commercialisation et distribution de produits destinés aux particuliers et aux professionnels.",
    },
    {
        icon: Wine,
        title: "Vins & spiritueux",
        description:
            "Une activité dédiée aux vins, champagnes et spiritueux.",
    },
];

const values = [
    {
        icon: Handshake,
        title: "Confiance",
        description:
            "Construire des relations commerciales basées sur la transparence et le respect des engagements.",
    },
    {
        icon: Target,
        title: "Écoute",
        description:
            "Comprendre les attentes de chaque client afin de proposer des solutions adaptées.",
    },
    {
        icon: ShieldCheck,
        title: "Professionnalisme",
        description:
            "Aborder chaque demande avec sérieux, méthode et rigueur.",
    },
];

export default function About() {
    return (
        <main className="bg-white text-slate-800">
            {/* HERO */}
            <section className="relative overflow-hidden bg-[#072662]">
                <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
                <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full border border-white/10" />

                <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D9AE58]">
                            <span className="h-px w-7 bg-[#D9AE58]" />
                            À propos de nous
                        </span>

                        <h1 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                            EUROPCAM INTERNATIONAL,
                            <span className="block text-[#D9AE58]">
                                votre partenaire commercial.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
                            Une entreprise orientée vers le commerce général,
                            l'import-export, le négoce automobile et la
                            distribution de vins et spiritueux.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link
                                to="/services"
                                className="inline-flex items-center gap-2 rounded-md bg-[#C39336] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#ad7f27]"
                            >
                                Découvrir nos services
                                <ArrowRight size={17} />
                            </Link>

                            <Link
                                to="/contact"
                                className="inline-flex items-center gap-2 rounded-md border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                            >
                                Nous contacter
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* PRESENTATION */}
            <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-20">
                <div>
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C39336]">
                        Qui sommes-nous ?
                    </span>

                    <h2 className="mt-3 text-2xl font-bold leading-tight text-[#072662] sm:text-3xl">
                        Une vision tournée vers les opportunités commerciales.
                    </h2>

                    <p className="mt-5 text-sm leading-7 text-slate-600">
                        EUROPCAM INTERNATIONAL évolue dans plusieurs secteurs
                        d'activité complémentaires. Notre approche consiste à
                        faciliter les échanges commerciaux, accompagner les
                        besoins d'approvisionnement et proposer des solutions
                        adaptées aux demandes de nos clients.
                    </p>

                    <p className="mt-4 text-sm leading-7 text-slate-600">
                        Nous intervenons notamment dans le commerce général,
                        l'import-export, le négoce automobile ainsi que les
                        vins et spiritueux, avec une attention particulière
                        portée à la qualité des échanges et au suivi des
                        demandes.
                    </p>

                    <Link
                        to="/boutique"
                        className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#1C6CA4] transition hover:text-[#072662]"
                    >
                        Explorer notre boutique
                        <ArrowRight size={17} />
                    </Link>
                </div>

                <div className="relative">
                    <img
                        src="/images/categories/import-export.jpg"
                        alt="Activités commerciales et import-export"
                        className="h-72 w-full rounded-lg object-cover sm:h-96"
                    />

                    <div className="absolute -bottom-5 left-4 right-4 rounded-lg border border-slate-100 bg-white p-5 shadow-lg sm:left-8 sm:right-8">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#C39336]">
                            EUROPCAM INTERNATIONAL
                        </p>
                        <p className="mt-2 text-sm font-semibold text-[#072662]">
                            Commerce général · Import-export · Distribution
                        </p>
                    </div>
                </div>
            </section>

            {/* MISSION */}
            <section className="bg-[#F5F7FA] py-16 lg:py-20">
                <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 md:grid-cols-2">
                    <div className="rounded-lg bg-[#072662] p-7 text-white sm:p-9">
                        <Target size={32} className="text-[#D9AE58]" />
                        <h2 className="mt-6 text-xl font-bold">
                            Notre mission
                        </h2>
                        <p className="mt-4 text-sm leading-7 text-blue-100">
                            Faciliter les opérations commerciales et
                            accompagner les particuliers et les professionnels
                            dans leurs besoins d'achat, d'approvisionnement et
                            de distribution.
                        </p>
                    </div>

                    <div className="rounded-lg border border-slate-200 bg-white p-7 sm:p-9">
                        <Globe2 size={32} className="text-[#1C6CA4]" />
                        <h2 className="mt-6 text-xl font-bold text-[#072662]">
                            Notre vision
                        </h2>
                        <p className="mt-4 text-sm leading-7 text-slate-600">
                            Développer des relations commerciales durables et
                            contribuer à rapprocher les marchés européens et
                            africains à travers des opportunités d'échanges
                            et de distribution.
                        </p>
                    </div>
                </div>
            </section>

            {/* ACTIVITIES */}
            <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
                <div className="max-w-2xl">
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C39336]">
                        Nos activités
                    </span>
                    <h2 className="mt-3 text-2xl font-bold text-[#072662] sm:text-3xl">
                        Plusieurs domaines, une même ambition.
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-slate-500">
                        Nos activités couvrent différents besoins du marché
                        et offrent plusieurs possibilités de collaboration.
                    </p>
                </div>

                <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {activities.map((activity) => {
                        const Icon = activity.icon;

                        return (
                            <div
                                key={activity.title}
                                className="rounded-lg border border-slate-200 p-5 transition hover:border-[#C39336] hover:shadow-md"
                            >
                                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-blue-50 text-[#1C6CA4]">
                                    <Icon size={22} />
                                </div>

                                <h3 className="mt-5 font-bold text-[#072662]">
                                    {activity.title}
                                </h3>

                                <p className="mt-3 text-sm leading-6 text-slate-500">
                                    {activity.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* VALUES */}
            <section className="border-t border-slate-100 bg-white py-16 lg:py-20">
                <div className="mx-auto max-w-7xl px-5 sm:px-8">
                    <div className="text-center">
                        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C39336]">
                            Nos valeurs
                        </span>
                        <h2 className="mt-3 text-2xl font-bold text-[#072662] sm:text-3xl">
                            Les principes qui nous guident.
                        </h2>
                    </div>

                    <div className="mt-10 grid gap-5 md:grid-cols-3">
                        {values.map((value) => {
                            const Icon = value.icon;

                            return (
                                <div
                                    key={value.title}
                                    className="border-t-2 border-[#C39336] bg-[#F5F7FA] p-6"
                                >
                                    <Icon
                                        size={27}
                                        className="text-[#1C6CA4]"
                                    />
                                    <h3 className="mt-5 font-bold text-[#072662]">
                                        {value.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-6 text-slate-500">
                                        {value.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-[#072662]">
                <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-white sm:text-2xl">
                            Construisons ensemble votre prochain projet.
                        </h2>
                        <p className="mt-2 text-sm text-blue-100">
                            Notre équipe est disponible pour étudier votre
                            demande.
                        </p>
                    </div>

                    <Link
                        to="/contact"
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#C39336] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#ad7f27]"
                    >
                        Prendre contact
                        <ArrowRight size={17} />
                    </Link>
                </div>
            </section>
        </main>
    );
}
