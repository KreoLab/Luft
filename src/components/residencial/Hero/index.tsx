import React from "react";
import Link from "next/link";

function Hero () {
    return (
        <section className="bg-[#FFFFFF] px-6 mt-28 ">
            <div className="mx-auto max-w-7xl">
                <p className="text-3xl font-semibold text-[#577DB2]">CAMBIA TU VIDA</p>

                <h1 className="mt-4 font-extrabold text-[#3A567E] text-3xl sm:text-4xl lg:text-6xl leading-[1.05] tracking-tight">
                    Respira bienestar, despiértate productivo, <br className="hidden sm:block" /> que tu familia viva en confort
                </h1>

                <p className="mt-6 max-w-5xl text-base sm:text-lg text-[#333333]">
                    En Luft®, transformamos tu hogar en un oasis de confort. Nuestro servicio
                    residencial, para instalar calefacción y aire acondicionado está diseñado para
                    ofrecerte climatización eficiente, silenciosa, estética y amigable con el planeta. Ya
                    sea en recámaras, salas de estar o estudio, nuestros sistemas se diseñan para tu
                    espacio y estilo de vida, sin desperdicio energético.
                </p>

                <p className="text-lg max-w-5xl font-semibold text-[#577DB2] mt-4">
                    Analizamos la carga térmica de tu recinto, utilizando herramientas
                    tecnológicas, aprobadas y sugeridas por el método “Cooling load
                    temperature difference (CLTD)” de ASHRAE®
                </p>

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                    <button className="px-6 py-3 bg-[#0A74FF] text-white rounded-md hover:opacity-90">
                        <Link href="https://api.whatsapp.com/send?phone=+5510172218&text=Me%20interesa%20su%20servicio%20de%20Respira%20bienestar,%20Vive%20fresco.">
                            Climatizacion Residencial
                        </Link>
                    </button>
                    <button className="px-6 py-3 rounded-md border border-black/20 bg-white hover:bg-black/5">
                        <Link href="https://api.whatsapp.com/send?phone=+5510172218&text=Me%20interesa%20su%20servicio%20de%20Respira%20bienestar,%20Vive%20fresco.">
                            Contáctanos
                        </Link>
                    </button>
                </div>
            </div>
        </section>
    );
}

export default Hero;
