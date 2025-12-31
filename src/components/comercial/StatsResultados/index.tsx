import React from "react";

function StatsResultados() {
    const items = [
        { title: "Eficiencia Comprobada en Paneles CELdek® y GLASdek®",
            value: "90%",
            foot: "Hasta 90% de eficiencia de evaporación",
            foot2: "Los paneles CELdek® y GLASdek® ofrecen máxima transferencia térmica con baja caída de presión.",
            foot3: "Certificados GREENGUARD Gold y UL, garantizan ambientes frescos, seguros y productivos.",
            foot4: "Duración promedio: 3 a 6 años según calidad del agua",
            foot5: "Caída de presión estática: hasta 4 veces menor que paneles genéricos",
        },


        { title: "Ahorro Energético Sustancia",
            value: "80%",
            foot: "Hasta 80% menos consumo eléctrico comparado con aire acondicionado tradicional.",
            foot2: "Los sistemas de aire lavado operan sin compresores ni gases refrigerantes, usando solo agua y electricidad.",
            foot3: "Ideales para naves industriales, talleres, almacenes y espacios de alto volumen.",
            foot4: "Temperatura reducida: de 30 °C a 21–23 °C en climas secos",
            foot5: "Costo operativo: hasta 10 veces menos",

        },
        { title: "Impacto Inmediato en Productividad y Bienestar",
            value: "85%",
            foot: "Ambientes más saludables y confortables",
            foot2: "El aire lavado mejora la calidad del aire, reduce el estrés térmico y aumenta la eficiencia del personal.",
            foot3: "Además, mantiene niveles adecuados de humedad en zonas críticas.",
            foot4: "Incremento en productividad: hasta 75% en espacios acondicionados correctamente",
            foot5: "Satisfacción del cliente: 85–90% en instalaciones industriales",

        },
    ];

    return (
        <section className="bg-[#FFFFFF]">
            <div className="mx-auto max-w-7xl text-center">
                <h2 className="font-extrabold text-[#3A567E] text-3xl sm:text-4xl lg:text-5xl leading-tight">
                    El enfriamiento evaporativo transforma tu entorno comerciales con eficiencia y resultados medibles.
                </h2>
            </div>

            <div className="mx-auto max-w-7xl mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
                {items.map((it, i) => (
                    <div key={i} className="rounded-2xl bg-white/50 p-6">
                        <h3 className="font-extrabold text-xl  text-[#2C4260]">{it.title}</h3>
                        <div className="mt-6 text-6xl font-extrabold  text-[#577DB2]">{it.value}</div>
                        <p className="mt-6 text-[#0f172a]/80">{it.foot}</p>
                        <p className="mt-6 text-[#0f172a]/80">{it.foot2}</p>
                        <p className="mt-6 text-[#0f172a]/80">{it.foot3}</p>
                        <p className="mt-6 text-[#0f172a]/80">{it.foot4}</p>
                        <p className="mt-6 text-[#0f172a]/80">{it.foot5}</p>

                    </div>
                ))}
            </div>
        </section>
    );
}

export default StatsResultados;
