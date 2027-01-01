
import { Link } from "react-router-dom";
import {
    ArrowRight,
    ArrowUpRight,
    CarFront,
    Globe2,
    Package,
    Wine,
    CheckCircle2,
    FileSearch,
    ClipboardCheck,
    Truck,
    Headphones,
} from "lucide-react";

const services = [
    {
        number: "01",
        title: "Négoce automobile",
        description:
            "Nous accompagnons vos projets d'achat et d'approvisionnement en véhicules, selon vos besoins et vos critères.",
        image: "/images/categories/automobile.jpg",
        icon: CarFront,
        features: [
            "Recherche de véhicules",
            "Accompagnement à l'achat",
            "Importation sur demande",
        ],
    },
    {
        number: "02",
        title: "Import-export",
        description:
            "Nous facilitons les opérations commerciales entre l'Europe et l'Afrique grâce à des solutions adaptées à vos besoins.",
        image: "/images/categories/import-export.jpg",
        icon: Globe2,
        features: [
            "Recherche de fournisseurs",
            "Approvisionnement international",
            "Accompagnement commercial",
        ],
    },
    {
        number: "03",
        title: "Commerce général",
        description:
            "Nous proposons une activité de commerce et de distribution de produits variés destinés aux particuliers et aux professionnels.",
        image: "/images/categories/commerce-general.jpg",
        icon: Package,
        features: [
            "Recherche de produits",
            "Vente et distribution",
            "Solutions d'approvisionnement",
        ],
    },
    {
        number: "04",
        title: "Vins & spiritueux",
        description:
            "Découvrez notre sélection de vins et spiritueux pour vos besoins personnels, professionnels et événementiels.",
        image: "/images/categories/vin.jpg",
        icon: Wine,
        features: [
            "Champagnes et vins",
            "Whiskys et spiritueux",
            "Commandes sur demande",
        ],
    },
];

const steps = [
    {
        number: "01",
        title: "Analyse de votre besoin",
        description:
            "Nous prenons le temps de comprendre votre demande, vos attentes et vos contraintes.",
        icon: FileSearch,
    },
    {
        number: "02",
        title: "Proposition commerciale",
        description:
            "Nous étudions votre demande et vous transmettons une proposition adaptée.",
        icon: ClipboardCheck,
    },
    {
        number: "03",
        title: "Validation",
        description:
            "Vous examinez notre proposition et confirmez votre accord avant le lancement.",
        icon: CheckCircle2,
    },
    {
        number: "04",
        title: "Exécution et suivi",
        description:
            "Nous assurons le suivi de votre demande et vous accompagnons jusqu'à sa réalisation.",
        icon: Truck,
    },
];

export default function Services() {
    return (
        <main className="bg-white text-slate-800">
            {/* HERO */}
            <section className="relative overflow-hidden bg-[#072662]">
                <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
                <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full border border-white/10" />

                <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-24">
                    <div>
                        <span className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D9AE58]">
                            <span className="h-px w-7 bg-[#D9AE58]" />
                            Nos domaines d'expertise
                        </span>

                        <h1 className="max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                            Des solutions commerciales adaptées à vos ambitions.
                        </h1>

                        <p className="mt-5 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">
                            EUROPCAM INTERNATIONAL vous accompagne dans vos
                            projets de commerce général, d'import-export, de
                            négoce automobile et de distribution de vins et
                            spiritueux.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link
                                to="/devis"
                                className="inline-flex items-center gap-2 rounded-md bg-[#C39336] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#ad7f27]"
                            >
                                Demander un devis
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

                    <div className="relative">
                        <div className="grid grid-cols-2 gap-3">
                            <img
                                src="/images/categories/automobile.jpg"
                                alt="Négoce automobile"
                                className="h-44 w-full rounded-lg object-cover sm:h-56"
                            />
                            <img
                                src="/images/categories/import-export.jpg"
                                alt="Import-export"
                                className="mt-8 h-44 w-full rounded-lg object-cover sm:h-56"
                            />
                            <img
                                src="/images/categories/commerce-general.jpg"
                                alt="Commerce général"
                                className="-mt-8 h-44 w-full rounded-lg object-cover sm:h-56"
                            />
                            <img
                                src="/images/categories/vin.jpg"
                                alt="Vins et spiritueux"
                                className="h-44 w-full rounded-lg object-cover sm:h-56"
                            />
                        </div>
                        <div className="absolute -bottom-4 left-1/2 hidden -translate-x-1/2 rounded-md border border-slate-100 bg-white px-5 py-3 shadow-lg sm:block">
                            <p className="text-sm font-bold text-[#072662]">
                                EUROPCAM INTERNATIONAL
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                                Votre partenaire commercial
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* INTRODUCTION */}
            <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
                <div className="mx-auto max-w-2xl text-center">
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C39336]">
                        Ce que nous faisons
                    </span>
                    <h2 className="mt-3 text-2xl font-bold text-[#072662] sm:text-3xl">
                        Nos services et domaines d'activité
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-slate-500">
                        Nous développons plusieurs activités commerciales afin
                        de répondre à différents besoins d'achat,
                        d'approvisionnement et de distribution.
                    </p>
                </div>

                <div className="mt-10 grid gap-6 sm:grid-cols-2">
                    {services.map((service) => {
                        const Icon = service.icon;

                        return (
                            <article
                                key={service.number}
                                className="group overflow-hidden rounded-lg border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
                            >
                                <div className="relative h-52 overflow-hidden bg-slate-100">
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                    />
                                    <span className="absolute left-4 top-4 rounded bg-[#072662] px-3 py-1.5 text-xs font-bold text-white">
                                        SERVICE {service.number}
                                    </span>
                                </div>

                                <div className="p-5 sm:p-6">
                                    <div className="flex items-center gap-3">
                                        <span className="flex h-10 w-10 items-center justify-center rounded-md bg-blue-50 text-[#1C6CA4]">
                                            <Icon size={21} />
                                        </span>
                                        <h3 className="text-lg font-bold text-[#072662]">
                                            {service.title}
                                        </h3>
                                    </div>

                                    <p className="mt-4 text-sm leading-6 text-slate-500">
                                        {service.description}
                                    </p>

                                    <ul className="mt-5 space-y-2.5">
                                        {service.features.map((feature) => (
                                            <li
                                                key={feature}
                                                className="flex items-center gap-2 text-sm text-slate-600"
                                            >
                                                <CheckCircle2
                                                    size={16}
                                                    className="shrink-0 text-[#C39336]"
                                                />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>

                                    <Link
                                        to="/devis"
                                        className="mt-6 inline-flex items-center gap-2 border-t border-slate-100 pt-4 text-sm font-semibold text-[#1C6CA4] transition hover:text-[#072662]"
                                    >
                                        Faire une demande
                                        <ArrowUpRight size={17} />
                                    </Link>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>

            {/* PROCESS */}
            <section className="bg-[#F5F7FA] py-16 lg:py-20">
                <div className="mx-auto max-w-7xl px-5 sm:px-8">
                    <div className="max-w-2xl">
                        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C39336]">
                            Notre méthode
                        </span>
                        <h2 className="mt-3 text-2xl font-bold text-[#072662] sm:text-3xl">
                            Comment travaillons-nous ?
                        </h2>
                        <p className="mt-4 text-sm leading-7 text-slate-500">
                            Chaque demande suit un processus clair pour
                            faciliter les échanges et assurer un bon suivi de
                            votre projet.
                        </p>
                    </div>

                    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {steps.map((step) => {
                            const Icon = step.icon;

                            return (
                                <div
                                    key={step.number}
                                    className="rounded-lg border border-slate-200 bg-white p-5"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="text-2xl font-bold text-[#C39336]">
                                            {step.number}
                                        </span>
                                        <Icon
                                            size={23}
                                            className="text-[#1C6CA4]"
                                        />
                                    </div>
                                    <h3 className="mt-6 font-bold text-[#072662]">
                                        {step.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-6 text-slate-500">
                                        {step.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* WHY EUROPCAM */}
            <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-20">
                <div>
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C39336]">
                        Notre engagement
                    </span>
                    <h2 className="mt-3 text-2xl font-bold text-[#072662] sm:text-3xl">
                        Un accompagnement commercial à chaque étape.
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-slate-500">
                        Notre objectif est de comprendre vos attentes et de
                        vous proposer un accompagnement adapté à la nature de
                        votre projet.
                    </p>

                    <div className="mt-7 space-y-5">
                        {[
                            {
                                title: "Écoute et compréhension",
                                text: "Une attention particulière portée à vos besoins.",
                            },
                            {
                                title: "Propositions adaptées",
                                text: "Des solutions étudiées selon votre demande.",
                            },
                            {
                                title: "Suivi et accompagnement",
                                text: "Un interlocuteur pour suivre votre projet.",
                            },
                        ].map((item) => (
                            <div key={item.title} className="flex gap-3">
                                <CheckCircle2
                                    size={20}
                                    className="mt-0.5 shrink-0 text-[#C39336]"
                                />
                                <div>
                                    <h3 className="text-sm font-bold text-[#072662]">
                                        {item.title}
                                    </h3>
                                    <p className="mt-1 text-sm text-slate-500">
                                        {item.text}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="rounded-lg bg-[#072662] p-7 text-white sm:p-10">
                    <Headphones
                        size={34}
                        className="text-[#D9AE58]"
                    />
                    <h3 className="mt-6 text-2xl font-bold">
                        Vous avez un projet ?
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-blue-100">
                        Présentez-nous votre besoin. Notre équipe pourra
                        étudier votre demande et vous orienter vers une
                        solution adaptée.
                    </p>
                    <Link
                        to="/contact"
                        className="mt-7 inline-flex items-center gap-2 rounded-md bg-[#C39336] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#ad7f27]"
                    >
                        Parler à notre équipe
                        <ArrowRight size={17} />
                    </Link>
                </div>
            </section>

            {/* FINAL CTA */}
            <section className="border-t border-slate-100 bg-white">
                <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-[#072662] sm:text-2xl">
                            Concrétisons votre prochain projet.
                        </h2>
                        <p className="mt-2 text-sm text-slate-500">
                            Contactez EUROPCAM INTERNATIONAL pour discuter de
                            vos besoins.
                        </p>
                    </div>

                    <Link
                        to="/devis"
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#072662] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1C6CA4]"
                    >
                        Demander un devis
                        <ArrowRight size={17} />
                    </Link>
                </div>
            </section>
        </main>
    );
}
