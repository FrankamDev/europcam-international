
import {
    Truck,
    Package,
    CarFront,
    Wine,
} from "lucide-react";

const services = [
    { label: "Import-Export", icon: Truck },
    { label: "Distribution", icon: Package },
    { label: "Négoce Automobile", icon: CarFront },
    { label: "Vins & Spiritueux", icon: Wine },
];

export default function ServiceHighlights() {
    return (
        <section className="bg-white px-2 py-5 sm:px-5 sm:py-7">
            <div className="mx-auto grid max-w-7xl grid-cols-4">
                {services.map((service, index) => {
                    const Icon = service.icon;

                    return (
                        <div
                            key={service.label}
                            className={`flex min-w-0 flex-col items-center justify-center gap-2 px-1 text-center text-brand-navy ${index !== 0 ? "border-l border-slate-200" : ""
                                }`}
                        >
                            <Icon
                                size={25}
                                strokeWidth={1.8}
                                className="sm:h-8 sm:w-8"
                            />

                            <span className="max-w-[76px] text-[9px] font-bold leading-tight sm:max-w-none sm:text-sm">
                                {service.label}
                            </span>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
