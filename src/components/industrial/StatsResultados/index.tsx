import React from "react";
import Image from "next/image";
import AireIndustrial from "@/assets/AireIndustria.png";

function StatsResultados() {
    const items = [
        {
            title: "Sin HVAC",
            text: "Puedes producir más barato, pero con variabilidad, fallas y retrabajos.",
            highlight: false,
        },
        {
            title: "Con HVAC",
            text: "Produces de forma más predecible, con menos scrap (mermas) y menos reproceso.",
            highlight: true,
        },
    ];

    const benefits = [
        "Protege maquinaria",
        "Mejora calidad",
        "Estabiliza producción",
        "Reduce pérdidas",
        "Incrementa eficiencia",
        "Mejora imagen y confianza hacia tus clientes",
    ];

    return (
        <section className="bg-white px-6 py-16 sm:py-20 lg:py-12">
            <div className="mx-auto max-w-7xl">

                {/* TÍTULO */}
                <h2 className="text-center font-extrabold text-[#3A567E] text-2xl sm:text-3xl lg:text-4xl leading-tight">
                    Beneficios del <span className="text-[#577DB2]">AIRE ACONDICIONADO</span> para la
                    <span className="block sm:inline">industria</span>
                </h2>

                {/* TEXTO PRINCIPAL */}
                <div className="mt-10 max-w-4xl mx-auto space-y-5 text-base sm:text-lg text-[#0f172a]/85">
                    {items.map((item, i) => (
                        <p key={i} className="flex gap-3 items-start">
                            <span className="mt-1">
                                {item.highlight ? "✔️" : "❗"}
                            </span>
                            <span>
                                <strong>{item.title}</strong> → {item.text}
                            </span>
                        </p>
                    ))}

                    <p className="mt-6 font-semibold">
                        El resultado real es un mayor margen neto en cada unidad producida.
                    </p>
                </div>

                {/* LISTA DE BENEFICIOS */}
                <div className="mt-10 max-w-3xl mx-auto">
                    <p className="font-semibold mb-4">
                        El <strong>AIRE ACONDICIONADO</strong> es una inversión estratégica que:
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-6 list-disc list-inside text-[#0f172a]/85">
                        {benefits.map((b, i) => (
                            <li key={i}>{b}</li>
                        ))}
                    </ul>
                </div>

                {/* IMAGEN INDUSTRIAL */}
                <div className="mt-12 sm:mt-16">
                    <div className="relative w-full flex justify-center">
                        <div
                            className="
                                relative
                                w-full
                                max-w-[1100px]
                                h-[260px]        /* móvil */
                                sm:h-[360px]     /* tablet */
                                lg:h-[460px]     /* laptop */
                            "
                        >
                            <Image
                                src={AireIndustrial}
                                alt="Sistema de aire acondicionado industrial"
                                fill
                                className="object-contain object-center"
                                placeholder="blur"
                                quality={95}
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1100px"
                            />
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default StatsResultados;
