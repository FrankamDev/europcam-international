
import { useState } from "react";
import {
    MapPin,
    Phone,
    Mail,
    MessageCircle,
    Send,
    Globe,
    Clock,
    ArrowRight,
    CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

const company = {
    phone: "+237 6 90 461 830",
    phoneLink: "237690461830",
    email: "contact@europcam.com",
    address: "Yaoundé, Cameroun",
};

export default function Contact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "Demande d'information",
        message: "",
    });

    const handleChange = (
        event: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        setForm({
            ...form,
            [event.target.name]: event.target.value,
        });
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const message = `
Bonjour EUROPCAM INTERNATIONAL,

Nom : ${form.name}
E-mail : ${form.email}
Téléphone : ${form.phone}
Sujet : ${form.subject}

Message :
${form.message}
        `.trim();

        const url = `https://wa.me/${company.phoneLink}?text=${encodeURIComponent(message)}`;

        window.open(url, "_blank", "noopener,noreferrer");
    };

    const contactItems = [
        {
            icon: Phone,
            title: "Téléphone",
            value: company.phone,
            link: `tel:+${company.phoneLink}`,
            description: "Appelez directement notre équipe.",
        },
        {
            icon: Mail,
            title: "Adresse e-mail",
            value: company.email,
            link: `mailto:${company.email}`,
            description: "Pour vos demandes professionnelles.",
        },
        {
            icon: MapPin,
            title: "Notre localisation",
            value: company.address,
            link: "https://www.google.com/maps/search/?api=1&query=Yaounde%2C+Cameroon",
            description: "Retrouvez-nous au Cameroun.",
        },
    ];

    return (
        <main className="min-h-screen bg-[#f7f8fa] text-[#172033]">

            {/* HERO */}
            <section className="relative overflow-hidden bg-[#072662]">
                <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
                <div className="absolute -right-10 -top-14 h-52 w-52 rounded-full border border-white/10" />

                <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
                    <div className="max-w-2xl">
                        <div className="mb-5 inline-flex items-center gap-2 border border-white/20 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-gold">
                            <Globe size={13} />
                            EUROPCAM INTERNATIONAL
                        </div>

                        <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
                            Parlons de votre
                            <span className="block text-brand-gold">
                                prochain projet.
                            </span>
                        </h1>

                        <p className="mt-5 max-w-xl text-sm leading-7 text-white/70">
                            Une question, un besoin commercial ou un projet
                            d'import-export ? Notre équipe est disponible
                            pour échanger avec vous.
                        </p>
                    </div>
                </div>
            </section>

            {/* CONTACT CONTENT */}
            <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">

                <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">

                    {/* LEFT */}
                    <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-brand-blue">
                            Nos coordonnées
                        </span>

                        <h2 className="mt-3 text-2xl font-bold text-brand-navy">
                            Restons en contact
                        </h2>

                        <p className="mt-3 max-w-md text-[13px] leading-7 text-gray-500">
                            Retrouvez nos coordonnées et choisissez le moyen
                            qui vous convient pour communiquer avec nous.
                        </p>

                        <div className="mt-8 space-y-3">
                            {contactItems.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <a
                                        key={item.title}
                                        href={item.link}
                                        target={item.title === "Notre localisation" ? "_blank" : undefined}
                                        rel={item.title === "Notre localisation" ? "noreferrer" : undefined}
                                        className="group flex items-start gap-4 border border-gray-200 bg-white p-4 transition hover:border-brand-blue"
                                    >
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#eef3fa] text-brand-blue">
                                            <Icon size={19} />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <p className="text-[11px] font-semibold text-gray-500">
                                                {item.title}
                                            </p>

                                            <p className="mt-1 break-words text-sm font-bold text-brand-navy">
                                                {item.value}
                                            </p>

                                            <p className="mt-1 text-[11px] text-gray-500">
                                                {item.description}
                                            </p>
                                        </div>

                                        <ArrowRight
                                            size={15}
                                            className="mt-2 shrink-0 text-gray-400 transition group-hover:translate-x-1 group-hover:text-brand-blue"
                                        />
                                    </a>
                                );
                            })}
                        </div>

                        {/* WHATSAPP */}
                        <a
                            href={`https://wa.me/${company.phoneLink}`}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-5 flex items-center justify-between gap-3 bg-[#0d7d52] p-4 text-white transition hover:bg-[#096b45]"
                        >
                            <div className="flex items-center gap-3">
                                <MessageCircle size={23} />

                                <div>
                                    <p className="text-sm font-bold">
                                        Discuter sur WhatsApp
                                    </p>
                                    <p className="mt-1 text-[10px] text-white/75">
                                        Contactez directement notre équipe.
                                    </p>
                                </div>
                            </div>

                            <ArrowRight size={17} />
                        </a>

                        <div className="mt-5 flex items-start gap-3 border border-gray-200 bg-white p-4">
                            <Clock size={18} className="mt-0.5 shrink-0 text-brand-gold" />
                            <div>
                                <p className="text-[12px] font-bold text-brand-navy">
                                    À votre écoute
                                </p>
                                <p className="mt-1 text-[11px] leading-5 text-gray-500">
                                    Contactez-nous pour discuter de vos besoins
                                    et obtenir des informations sur nos services.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT: FORM */}
                    <div className="border border-gray-200 bg-white p-5 sm:p-8">
                        <div className="mb-7">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-blue">
                                Envoyez-nous un message
                            </span>

                            <h2 className="mt-2 text-xl font-bold text-brand-navy">
                                Comment pouvons-nous vous aider ?
                            </h2>

                            <p className="mt-2 text-[12px] leading-6 text-gray-500">
                                Remplissez les informations ci-dessous.
                                Votre message sera préparé pour un envoi via WhatsApp.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-[11px] font-semibold text-gray-700">
                                        Nom complet *
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        value={form.name}
                                        onChange={handleChange}
                                        placeholder="Votre nom"
                                        className="h-11 w-full border border-gray-200 px-3 text-[12px] outline-none transition focus:border-brand-blue"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-[11px] font-semibold text-gray-700">
                                        Téléphone *
                                    </label>

                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        value={form.phone}
                                        onChange={handleChange}
                                        placeholder="+237 ..."
                                        className="h-11 w-full border border-gray-200 px-3 text-[12px] outline-none transition focus:border-brand-blue"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-[11px] font-semibold text-gray-700">
                                    Adresse e-mail *
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="exemple@email.com"
                                    className="h-11 w-full border border-gray-200 px-3 text-[12px] outline-none transition focus:border-brand-blue"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-[11px] font-semibold text-gray-700">
                                    Sujet de votre demande *
                                </label>

                                <select
                                    name="subject"
                                    required
                                    value={form.subject}
                                    onChange={handleChange}
                                    className="h-11 w-full border border-gray-200 bg-white px-3 text-[12px] outline-none transition focus:border-brand-blue"
                                >
                                    <option>Demande d'information</option>
                                    <option>Demande de devis</option>
                                    <option>Commerce général</option>
                                    <option>Import-export</option>
                                    <option>Automobile</option>
                                    <option>Vins & Spiritueux</option>
                                    <option>Partenariat commercial</option>
                                    <option>Autre demande</option>
                                </select>
                            </div>

                            <div>
                                <label className="mb-2 block text-[11px] font-semibold text-gray-700">
                                    Votre message *
                                </label>

                                <textarea
                                    name="message"
                                    required
                                    rows={6}
                                    value={form.message}
                                    onChange={handleChange}
                                    placeholder="Décrivez votre besoin ou votre projet..."
                                    className="w-full resize-y border border-gray-200 p-3 text-[12px] leading-6 outline-none transition focus:border-brand-blue"
                                />
                            </div>

                            <button
                                type="submit"
                                className="flex h-12 w-full items-center justify-center gap-2 bg-brand-navy px-5 text-[12px] font-bold text-white transition hover:bg-brand-blue"
                            >
                                <Send size={15} />
                                Envoyer via WhatsApp
                            </button>

                            <p className="flex items-center justify-center gap-2 text-center text-[10px] text-gray-400">
                                <CheckCircle2 size={13} />
                                Vos informations servent à traiter votre demande.
                            </p>
                        </form>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="border-t border-gray-200 bg-white">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-left">
                    <div>
                        <h2 className="text-lg font-bold text-brand-navy">
                            Découvrez nos produits et services
                        </h2>
                        <p className="mt-1 text-[12px] text-gray-500">
                            Explorez notre catalogue EUROPCAM INTERNATIONAL.
                        </p>
                    </div>

                    <Link
                        to="/boutique"
                        className="inline-flex h-11 items-center gap-2 bg-brand-gold px-5 text-[11px] font-bold text-brand-navy transition hover:bg-yellow-400"
                    >
                        Explorer la boutique
                        <ArrowRight size={15} />
                    </Link>
                </div>
            </section>
        </main>
    );
}
