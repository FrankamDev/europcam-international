
import { useEffect, useRef, useState } from "react";
import {
    Bot,
    MessageCircle,
    X,
    Send,
    Sparkles,
    ArrowRight,
    ArrowUpRight,
    ShoppingBag,
    FileText,
    Globe2,
    Handshake,
    Package,
    Headphones,
    RotateCcw,
    Check,
    Phone,
    ChevronRight,
} from "lucide-react";

const WHATSAPP_NUMBER = "237690461830";

type Message = {
    id: number;
    role: "assistant" | "user";
    text: string;
};

type QuickAction = {
    label: string;
    description: string;
    icon: typeof ShoppingBag;
    message: string;
};

const quickActions: QuickAction[] = [
    {
        label: "Acheter un produit",
        description: "Catalogue et disponibilité",
        icon: ShoppingBag,
        message: "Je souhaite acheter un produit.",
    },
    {
        label: "Obtenir un devis",
        description: "Recevoir une proposition",
        icon: FileText,
        message: "Je souhaite obtenir un devis.",
    },
    {
        label: "Import & Export",
        description: "Commerce international",
        icon: Globe2,
        message: "Je souhaite discuter d'un projet d'import-export.",
    },
    {
        label: "Partenariat",
        description: "Collaboration commerciale",
        icon: Handshake,
        message: "Je souhaite proposer un partenariat commercial.",
    },
];

const welcomeMessage =
    "Bonjour et bienvenue chez EUROPCAM INTERNATIONAL. Je suis votre assistant commercial. Je peux vous orienter vers le service adapté à votre besoin. Que souhaitez-vous faire aujourd'hui ?";

function getResponse(message: string) {
    const text = message.toLowerCase();

    if (
        text.includes("acheter") ||
        text.includes("produit") ||
        text.includes("catalogue")
    ) {
        return {
            text: "Très bien. Nous pouvons vous accompagner dans votre achat. Pour mieux vous orienter, indiquez-nous le nom du produit recherché, la quantité souhaitée et votre ville.",
            suggestions: [
                "Je recherche un produit précis.",
                "Je veux consulter le catalogue.",
                "Je souhaite connaître les prix.",
            ],
        };
    }

    if (text.includes("devis") || text.includes("prix")) {
        return {
            text: "Nous pouvons préparer une proposition adaptée à votre besoin. Précisez le produit ou le service, la quantité et votre destination.",
            suggestions: [
                "Je connais déjà le produit.",
                "J'ai besoin de conseils.",
                "Je souhaite parler à un conseiller.",
            ],
        };
    }

    if (
        text.includes("import") ||
        text.includes("export") ||
        text.includes("international")
    ) {
        return {
            text: "Nous pouvons échanger sur votre projet de commerce international. Quels produits souhaitez-vous importer ou exporter, et entre quels pays ?",
            suggestions: [
                "Importer depuis l'Europe.",
                "Exporter depuis l'Afrique.",
                "Discuter avec un conseiller.",
            ],
        };
    }

    if (text.includes("partenariat") || text.includes("collaboration")) {
        return {
            text: "Nous sommes disponibles pour étudier votre proposition de collaboration. Présentez brièvement votre entreprise, votre activité et le type de partenariat envisagé.",
            suggestions: [
                "Je suis fournisseur.",
                "Je suis distributeur.",
                "Je souhaite présenter mon entreprise.",
            ],
        };
    }

    if (
        text.includes("conseiller") ||
        text.includes("humain") ||
        text.includes("whatsapp")
    ) {
        return {
            text: "Bien sûr. Vous pouvez poursuivre directement avec notre équipe commerciale sur WhatsApp. Je peux également transmettre le résumé de notre échange.",
            suggestions: [],
        };
    }

    return {
        text: "Merci pour ces précisions. Pour que notre équipe puisse vous accompagner efficacement, vous pouvez continuer sur WhatsApp et lui transmettre votre demande.",
        suggestions: [
            "Je souhaite un devis.",
            "Je veux parler à un conseiller.",
        ],
    };
}

export default function WhatsAppAssistant() {
    const [open, setOpen] = useState(false);
    const [input, setInput] = useState("");
    const [typing, setTyping] = useState(false);
    const [showWelcome, setShowWelcome] = useState(true);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            role: "assistant",
            text: welcomeMessage,
        },
    ]);
    const [suggestions, setSuggestions] = useState(quickActions);

    const endRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const timerRef = useRef<number | null>(null);

    useEffect(() => {
        if (!open) return;

        endRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "end",
        });
    }, [messages, typing, open]);

    useEffect(() => {
        if (!open) return;

        const timer = window.setTimeout(() => {
            inputRef.current?.focus();
        }, 350);

        return () => window.clearTimeout(timer);
    }, [open]);

    useEffect(() => {
        return () => {
            if (timerRef.current !== null) {
                window.clearTimeout(timerRef.current);
            }
        };
    }, []);

    const sendMessage = (value: string) => {
        const text = value.trim();

        if (!text || typing) return;

        const userMessage: Message = {
            id: Date.now(),
            role: "user",
            text,
        };

        setMessages((previous) => [...previous, userMessage]);
        setInput("");
        setSuggestions([]);
        setTyping(true);

        timerRef.current = window.setTimeout(() => {
            const result = getResponse(text);

            setMessages((previous) => [
                ...previous,
                {
                    id: Date.now() + 1,
                    role: "assistant",
                    text: result.text,
                },
            ]);

            setSuggestions(
                result.suggestions.map((item) => ({
                    label: item,
                    description: "Continuer cette discussion",
                    icon: ArrowRight,
                    message: item,
                }))
            );

            setTyping(false);
            timerRef.current = null;
        }, 750);
    };

    const startNewConversation = () => {
        if (timerRef.current !== null) {
            window.clearTimeout(timerRef.current);
            timerRef.current = null;
        }

        setMessages([
            {
                id: Date.now(),
                role: "assistant",
                text: welcomeMessage,
            },
        ]);

        setSuggestions(quickActions);
        setTyping(false);
        setInput("");
    };

    const openWhatsApp = () => {
        const conversation = messages
            .filter((message) => message.role === "user")
            .map((message) => `Client : ${message.text}`)
            .join("\n");

        const message = conversation
            ? `Bonjour EUROPCAM INTERNATIONAL,\n\nJe souhaite poursuivre ma demande avec votre équipe.\n\nRésumé de mon échange :\n${conversation}\n\nMerci.`
            : "Bonjour EUROPCAM INTERNATIONAL, je souhaite obtenir des informations sur vos services.";

        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

        window.open(url, "_blank", "noopener,noreferrer");
    };

    return (
        <div className="fixed bottom-5 right-4 z-[100] flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">

            {/* ASSISTANT WINDOW */}
            <div
                aria-hidden={!open}
                className={`origin-bottom-right transition-all duration-300 ease-out ${open
                        ? "visible translate-y-0 scale-100 opacity-100"
                        : "pointer-events-none invisible translate-y-5 scale-95 opacity-0"
                    }`}
            >
                <div className="flex h-[min(650px,calc(100dvh-110px))] w-[min(400px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_80px_rgba(7,38,98,0.20)]">

                    {/* TOP HEADER */}
                    <div className="relative overflow-hidden bg-[#072662] px-5 pb-4 pt-5 text-white">
                        <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full border border-white/10" />
                        <div className="absolute -right-5 -top-10 h-32 w-32 rounded-full border border-white/10" />

                        <div className="relative flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
                                    <Bot size={25} />

                                    <span className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-[#072662] bg-emerald-400" />
                                </div>

                                <div>
                                    <div className="flex items-center gap-2">
                                        <h3 className="text-[13px] font-bold">
                                            EUROPCAM AI
                                        </h3>
                                        <Sparkles size={13} className="text-[#C39336]" />
                                    </div>

                                    <p className="mt-1 text-[10px] text-white/65">
                                        Votre assistant commercial
                                    </p>

                                    <p className="mt-1 flex items-center gap-1.5 text-[9px] text-emerald-300">
                                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                        Disponible pour vous orienter
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-1">
                                <button
                                    onClick={startNewConversation}
                                    title="Nouvelle conversation"
                                    aria-label="Nouvelle conversation"
                                    className="rounded-lg p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
                                >
                                    <RotateCcw size={16} />
                                </button>

                                <button
                                    onClick={() => setOpen(false)}
                                    title="Fermer"
                                    aria-label="Fermer l'assistant"
                                    className="rounded-lg p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
                                >
                                    <X size={19} />
                                </button>
                            </div>
                        </div>

                        <div className="relative mt-4 flex items-center gap-2 border-t border-white/10 pt-3">
                            <Sparkles size={13} className="shrink-0 text-[#C39336]" />
                            <p className="text-[10px] leading-5 text-white/65">
                                Un accompagnement simple pour vos projets commerciaux.
                            </p>
                        </div>
                    </div>

                    {/* CONVERSATION */}
                    <div className="flex-1 space-y-4 overflow-y-auto bg-[#F7F8FB] px-3 py-4 sm:px-4">

                        <div className="text-center">
                            <span className="rounded-full border border-slate-100 bg-white px-3 py-1.5 text-[9px] text-slate-400">
                                Aujourd'hui · EUROPCAM
                            </span>
                        </div>

                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className={`flex items-end gap-2 ${message.role === "user"
                                        ? "justify-end"
                                        : "justify-start"
                                    }`}
                            >
                                {message.role === "assistant" && (
                                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#072662] text-white">
                                        <Bot size={15} />
                                    </div>
                                )}

                                <div
                                    className={`max-w-[84%] px-3.5 py-3 text-[11px] leading-[1.8] ${message.role === "user"
                                            ? "rounded-2xl rounded-br-sm bg-[#072662] text-white"
                                            : "rounded-2xl rounded-bl-sm border border-slate-100 bg-white text-slate-700 shadow-sm"
                                        }`}
                                >
                                    {message.text}
                                </div>
                            </div>
                        ))}

                        {typing && (
                            <div className="flex items-end gap-2">
                                <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#072662] text-white">
                                    <Bot size={15} />
                                </div>

                                <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm border border-slate-100 bg-white px-4 py-3 shadow-sm">
                                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#1C6CA4]" />
                                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#1C6CA4] [animation-delay:150ms]" />
                                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#1C6CA4] [animation-delay:300ms]" />
                                </div>
                            </div>
                        )}

                        <div ref={endRef} />
                    </div>

                    {/* SUGGESTIONS */}
                    {suggestions.length > 0 && !typing && (
                        <div className="border-t border-slate-100 bg-white px-3 py-3">
                            <p className="mb-2.5 text-[10px] font-bold text-slate-500">
                                {messages.length === 1
                                    ? "Comment pouvons-nous vous aider ?"
                                    : "Pour continuer"}
                            </p>

                            <div className="grid grid-cols-2 gap-2">
                                {suggestions.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <button
                                            key={item.label}
                                            onClick={() => sendMessage(item.message)}
                                            className="group flex min-h-[62px] items-center gap-2 rounded-xl border border-slate-200 p-2.5 text-left transition hover:border-[#1C6CA4] hover:bg-blue-50/60"
                                        >
                                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eef3fa] text-[#1C6CA4] transition group-hover:bg-white">
                                                <Icon size={16} />
                                            </span>

                                            <span className="min-w-0">
                                                <span className="block text-[10px] font-bold text-slate-700">
                                                    {item.label}
                                                </span>
                                                <span className="mt-1 block text-[9px] leading-4 text-slate-400">
                                                    {item.description}
                                                </span>
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* INPUT */}
                    <div className="border-t border-slate-100 bg-white p-3">
                        <form
                            onSubmit={(event) => {
                                event.preventDefault();
                                sendMessage(input);
                            }}
                            className="flex items-center gap-2"
                        >
                            <input
                                ref={inputRef}
                                value={input}
                                onChange={(event) => setInput(event.target.value)}
                                placeholder="Écrivez votre demande..."
                                maxLength={1500}
                                className="h-11 min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 text-[11px] outline-none transition placeholder:text-slate-400 focus:border-[#1C6CA4] focus:bg-white"
                            />

                            <button
                                type="submit"
                                disabled={!input.trim() || typing}
                                aria-label="Envoyer"
                                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#072662] text-white transition hover:bg-[#1C6CA4] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <Send size={16} />
                            </button>
                        </form>

                        <button
                            onClick={openWhatsApp}
                            className="mt-2.5 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#0D9F68] text-[11px] font-bold text-white transition hover:bg-[#087f53] active:scale-[0.99]"
                        >
                            <MessageCircle size={16} />
                            Parler à notre équipe sur WhatsApp
                            <ArrowUpRight size={14} />
                        </button>

                        <p className="mt-2 text-center text-[9px] text-slate-400">
                            EUROPCAM INTERNATIONAL · Assistance commerciale
                        </p>
                    </div>
                </div>
            </div>

            {/* FLOATING LAUNCHER */}
            <div className="flex items-center gap-3">
                {!open && showWelcome && (
                    <button
                        onClick={() => {
                            setOpen(true);
                            setShowWelcome(false);
                        }}
                        className="animate-in fade-in slide-in-from-bottom-2 rounded-xl border border-slate-100 bg-white px-3.5 py-3 text-left shadow-lg transition hover:-translate-y-0.5"
                    >
                        <div className="flex items-center gap-2">
                            <Sparkles size={13} className="text-[#C39336]" />
                            <span className="text-[11px] font-bold text-[#072662]">
                                Besoin d'un accompagnement ?
                            </span>
                        </div>
                        <p className="mt-1 text-[9px] text-slate-500">
                            Notre assistant peut vous orienter.
                        </p>
                    </button>
                )}

                <button
                    onClick={() => {
                        setOpen((previous) => !previous);
                        setShowWelcome(false);
                    }}
                    aria-label={open ? "Fermer l'assistant" : "Ouvrir l'assistant"}
                    aria-expanded={open}
                    className="group relative flex h-[62px] w-[62px] items-center justify-center rounded-full bg-[#0D9F68] text-white shadow-[0_8px_35px_rgba(13,159,104,0.35)] transition duration-300 hover:scale-105 hover:bg-[#078a59] active:scale-95"
                >
                    {!open && (
                        <>
                            <span className="absolute inset-0 animate-ping rounded-full bg-[#0D9F68]/20" />
                            <span className="absolute inset-1 rounded-full border border-white/25" />
                        </>
                    )}

                    <span className="relative transition-transform duration-300 group-hover:rotate-6">
                        {open ? <X size={25} /> : <MessageCircle size={27} />}
                    </span>

                    {!open && (
                        <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-[#C39336] text-[9px] font-bold text-[#072662]">
                            <Sparkles size={10} />
                        </span>
                    )}
                </button>
            </div>
        </div>
    );
}
