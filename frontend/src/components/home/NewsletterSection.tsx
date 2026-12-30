
import { useState } from "react";
import { Mail, ArrowRight } from "lucide-react";

export default function NewsletterSection() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!email.trim()) return;

        setMessage("Inscription enregistrée en démonstration.");
        setEmail("");
    }

    return (
        <section className="bg-white px-3 pb-7 pt-3 sm:px-6">
            <div className="mx-auto flex max-w-7xl flex-col gap-4 rounded-xl bg-brand-navy p-4 text-white shadow-md sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8 sm:py-5">

                <div className="flex items-center gap-3">
                    <Mail
                        size={34}
                        strokeWidth={1.5}
                        className="shrink-0 text-brand-gold sm:h-11 sm:w-11"
                    />

                    <div>
                        <h2 className="text-sm font-extrabold sm:text-lg">
                            Restez informé de nos offres
                        </h2>

                        <p className="mt-1 max-w-md text-[10px] leading-relaxed text-white/75 sm:text-xs">
                            Inscrivez-vous à notre newsletter et recevez nos nouveautés,
                            promotions et opportunités commerciales.
                        </p>
                    </div>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="flex w-full gap-2 sm:max-w-md"
                >
                    <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md bg-white px-3">
                        <Mail size={15} className="shrink-0 text-slate-400" />

                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(event) => {
                                setEmail(event.target.value);
                                setMessage("");
                            }}
                            placeholder="Votre adresse email"
                            className="w-full min-w-0 py-3 text-[10px] text-slate-800 outline-none placeholder:text-slate-400 sm:text-xs"
                        />
                    </div>

                    <button
                        type="submit"
                        className="inline-flex shrink-0 items-center gap-1 rounded-md bg-brand-gold px-3 py-3 text-[10px] font-bold text-brand-navy transition hover:bg-yellow-400 sm:px-4 sm:text-xs"
                    >
                        S'inscrire
                        <ArrowRight size={13} />
                    </button>
                </form>

                {message && (
                    <p role="status" className="text-xs text-white/90">
                        {message}
                    </p>
                )}

            </div>
        </section>
    );
}
