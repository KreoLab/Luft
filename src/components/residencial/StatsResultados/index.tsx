import React from "react";

function StatsResultados() {
    const items = [
        { title: "Confort Térmico",
            value: "90%",
            foot: "Confort térmico: Los minisplits te permiten disfrutar de un ambiente fresco en verano y cálido en invierno, ajustando la temperatura a tu gusto y garantizando un clima interior ideal durante todo el año.",
        },


        { title: "Ahorro Eficiencia",
            value: "80%",
            foot: "Ahorro y eficiencia: Gracias a su tecnología de vanguardia, como los sistemas inverter, los minisplits consumen menos energía, lo que se traduce en una reducción significativa en tu factura de electricidad.",

        },
        { title: "Instalación VSersátil",
            value: "85%",
            foot: "Instalación versátil: La instalación es más sencilla y menos invasiva que la de otros sistemas, ya que consta de dos unidades separadas (una interior y una exterior) que se conectan con un pequeño conducto.",

        },
    ];

    return (
        <section className="bg-[#FFFFFF]">
            <div className="mx-auto max-w-7xl text-center">
                <h2 className="font-extrabold text-[#3A567E] text-3xl sm:text-4xl lg:text-5xl leading-tight">
                    El enfriamiento evaporativo transforma tu entorno residencial con eficiencia y resultados medibles.
                </h2>
            </div>

            <div className="mx-auto max-w-7xl mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
                {items.map((it, i) => (
                    <div key={i} className="rounded-2xl bg-white/50 p-6">
                        <h3 className="font-extrabold text-xl  text-[#2C4260]">{it.title}</h3>
                        <div className="mt-6 text-6xl font-extrabold  text-[#577DB2]">{it.value}</div>
                        <p className="mt-6 text-[#0f172a]/80">{it.foot}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default StatsResultados;
