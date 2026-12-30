
import {
    ShieldCheck,
    Star,
    Users,
    Globe,
} from "lucide-react";

const advantages = [
    {
        title: "Fiabilité",
        description: "Des produits authentiques et conformes.",
        icon: ShieldCheck,
    },
    {
        title: "Qualité",
        description: "Des marques et fabricants de référence.",
        icon: Star,
    },
    {
        title: "Accompagnement",
        description: "Un service client réactif et personnalisé.",
        icon: Users,
    },
    {
        title: "Ouverture internationale",
        description: "Un réseau de partenaires en Afrique et dans le monde.",
        icon: Globe,
    },
];

export default function WhyChooseUs() {
    return (
        <section className="bg-white px-4 py-6 sm:px-6">
            <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[34%_1fr] lg:items-center">

                {/* IMAGE DE L'ENTREPRISE */}
                <div className="overflow-hidden rounded-xl">
                    <img
                        src="/images/about/europcam-building.jpg"
                        alt="EUROPCAM INTERNATIONAL"
                        loading="lazy"
                        className="h-44 w-full object-cover sm:h-56 lg:h-48"
                    />
                </div>

                {/* AVANTAGES */}
                <div>
                    <div className="mb-5 flex items-center gap-2">
                        <span className="h-[2px] w-7 bg-brand-gold" />
                        <h2 className="text-lg font-extrabold text-brand-navy sm:text-2xl">
                            Pourquoi choisir EUROPCAM ?
                        </h2>
                    </div>

                    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-3">
                        {advantages.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="min-w-0 border-slate-200 lg:border-l lg:pl-3"
                                >
                                    <Icon
                                        size={24}
                                        strokeWidth={1.8}
                                        className="mb-2 text-brand-gold"
                                    />

                                    <h3 className="text-xs font-extrabold text-brand-navy sm:text-sm">
                                        {item.title}
                                    </h3>

                                    <p className="mt-1 text-[10px] leading-relaxed text-slate-600 sm:text-xs">
                                        {item.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>
        </section>
    );
}
