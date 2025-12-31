import React from "react";
import Image from "next/image";
import { PiThermometerColdDuotone } from "react-icons/pi";
import { MdInvertColors } from "react-icons/md";
import { GiThermometerCold } from "react-icons/gi";

import Greenguard from "@/assets/Greenguard.png";
import Nina from "@/assets/Niña.png";

function PasosFuncionamiento() {
    const columnas = [
        {
            icon: <PiThermometerColdDuotone className="text-[#3A567E]" size={54} />,
            title: (
                <>
                    Soluciones
                    <br />
                    diseñadas para
                    <br />
                    cada aplicación
                </>
            ),
            paragraphs: [
                "Enfriamiento / refrescamiento focalizado donde se necesita.",
                "Unidades de Aire Lavado (ULA’s) lavadoras de aire diseñadas para proyectos específicos.",
                "Grandes cantidades de aire, para grandes áreas industriales, que requieran ventilarse e incrementar la productividad del capital humano en los meses de primavera-verano.",
                "Las áreas industriales, quedan con presión positiva y AIRE NUEVO todo el tiempo, evitando el ingreso de contaminantes y/o polvo.",
            ],
        },
        {
            icon: <MdInvertColors className="text-[#3A567E]" size={54} />,
            title: (
                <>
                    Ventajas que nos
                    <br />
                    diferencian
                </>
            ),
            paragraphs: [
                "Spot coolers más livianos y resistentes. Fabricados en polipropileno de alta resistencia. La mayor durabilidad. Bajo mantenimiento.",
                "En la mayoría de los casos no es necesario calculo estructural para la instalación.",
                "Mandos remotos alámbricos a distancia, donde se puede operar como cajas de ventilación o aire lavado.",
                "El mayor volumen de flujo de aire, al menor consumo energético. CFM / KWH",
                "La mayor eficiencia de enfriamiento, garantizada.",
            ],
        },
        {
            icon: <GiThermometerCold className="text-[#3A567E]" size={54} />,
            title: (
                <>
                    Calidad garantizada
                    <br />
                    en sitio
                </>
            ),
            paragraphs: [
                "Certificaciones de clase mundial.",
                "Confíe en los EXPERTOS.",
                "Paneles Munters CELdek® y GLASdek® con certificado UL® GREENGUARD GOLD",
                "Adiós a aromas insoportables, alergias y a la baja capacidad de enfriamiento de las lavadoras de aire.",
            ],
            rightMedia: true,
        },
    ];

    return (
        <section className="bg-white px-6 py-10 sm:py-12 lg:py-14">
            <div className="mx-auto max-w-6xl">
                {/* Título */}
                <h2 className="text-center font-extrabold text-[#3A567E] text-2xl sm:text-3xl lg:text-4xl tracking-tight leading-tight">
                    Beneficios del enfriamiento evaporativo para la
                    <br />
                    <span className="uppercase">INDUSTRIA</span>
                </h2>

                {/* Grid */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-10 items-start">
                    {/* Columna 1 y 2 iguales */}
                    {columnas.map((col, idx) => (
                        <article key={idx} className="text-center">
                            {/* Icon */}
                            <div className="flex justify-center">{col.icon}</div>

                            {/* Title */}
                            <h3 className="mt-4 font-extrabold text-[#2C4260] text-xl sm:text-2xl leading-tight">
                                {col.title}
                            </h3>

                            {/* Text blocks */}
                            <div className="mt-4 space-y-5">
                                {col.paragraphs.map((p, i) => (
                                    <p
                                        key={i}
                                        className="text-[#0f172a]/70 text-sm sm:text-[15px] leading-relaxed"
                                    >
                                        {p}
                                    </p>
                                ))}
                            </div>

                            {/* Extra media only in column 3 */}
                            {col.rightMedia ? (
                                <div className="mt-6 flex flex-col items-center gap-4">
                                    <p className="text-[#0f172a]/60 text-sm sm:text-[15px]">
                                        Respire tranquilo
                                    </p>

                                    <div className="flex items-center justify-center gap-4">
                                        <div className="relative w-[92px] sm:w-[105px] aspect-square overflow-hidden rounded-md">
                                            <Image
                                                src={Nina}
                                                alt="Respire tranquilo"
                                                fill
                                                className="object-cover"
                                                placeholder="blur"
                                                quality={90}
                                            />
                                        </div>

                                        <div className="relative w-[78px] sm:w-[88px] aspect-[3/4]">
                                            <Image
                                                src={Greenguard}
                                                alt="Greenguard Gold"
                                                fill
                                                className="object-contain"
                                                placeholder="blur"
                                                quality={90}
                                            />
                                        </div>
                                    </div>
                                </div>
                            ) : null}
                        </article>
                    ))}
                </div>

                {/* CTA opcional (si lo quieres como en tu componente original, sin romper el diseño) */}
                <div className="mt-10 flex justify-center">
                    <a
                        href="https://api.whatsapp.com/send?phone=+4272990214&text=Me%20interesa%20su%20servicio%20de%20Beneficios%20del%20enfriamiento%20evaporativo%20para%20entornos%20industriales"
                        className="inline-flex items-center justify-center rounded-xl px-6 py-3 bg-[#007BFF] text-white hover:opacity-90 transition font-semibold"
                    >
                        Contáctanos
                    </a>
                </div>
            </div>
        </section>
    );
}

export default PasosFuncionamiento;
