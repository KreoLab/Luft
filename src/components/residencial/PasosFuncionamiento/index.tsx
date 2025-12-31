import React from "react";
import { PiThermometerColdDuotone } from "react-icons/pi";
import { MdInvertColors } from "react-icons/md";
import { GiThermometerCold } from "react-icons/gi";

function PasosFuncionamiento() {
    const cards = [
        {
            icon: <PiThermometerColdDuotone className="text-[#3A567E]" size={50} />,
            title: "Soluciones diseñadas residenciales.",
            text: "Soluciones diseñadas residenciales\" se refiere a la creación de espacios habitables a medida, que combinan la funcionalidad, la estética y la adaptación a las necesidades y gustos de cada cliente, utilizando materiales y diseños únicos para que cada hogar sea práctico, seguro, duradero y un reflejo de la personalidad de sus habitantes.",
        },
        {
            icon: <MdInvertColors className="text-[#3A567E]" size={50} />,
            title: "Ventajas que nos diferencian.",
            text: "Mejora de la calidad de vida y confort que ofrecen estos sistemas, incluyendo un ambiente más fresco y saludable. Sus principales diferenciadores son la regulación de la temperatura, la mejora de la calidad del aire al filtrar alérgenos, el control de la humedad para prevenir moho, y la protección de muebles y dispositivos electrónicos. Además, proporcionan un entorno que mejora el descanso y el rendimiento, e incluso pueden contribuir a un mayor valor de la vivienda.",
        },
        {
            icon: <GiThermometerCold className="text-[#3A567E]" size={50} />,
            title: "Calidad garantizada en sitio.",
            text: "Brindamos  un servicio confiable y de alta calidad para que disfrutes de todos estos beneficios del aire acondicionado.",
        },
    ];

    return (
        <section className="bg-[#FFFFFF] px-6 py-16 sm:py-20">
            <div className="mx-auto max-w-7xl">
                <h2 className="text-center font-extrabold text-[#3A567E] text-3xl sm:text-4xl lg:text-5xl tracking-tight">
                    Beneficios del aire acondicionado en tu residencia.
                </h2>

                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10">
                    {cards.map((c, idx) => (
                        <article key={idx} className="text-center">
                            {/* Ícono */}
                            <div className="flex justify-center">{c.icon}</div>

                            {/* Título */}
                            <h3 className="mt-6 font-extrabold text-2xl text-[#2C4260]">
                                {c.title}
                            </h3>

                            {/* Texto */}
                            <p className="mt-4 text-[#0f172a]/80">{c.text}</p>

                            {/* Botón */}
                            <div className="mt-6">
                                <a href="https://api.whatsapp.com/send?phone=+5510172218&text=Me%20interesa%20su%20servicio%20de%20Beneficios%20del%20aire%20acondicionado%20en%20tu%20residencia."
                                    className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 bg-[#007BFF] text-white hover:opacity-90 transition">
                                    Contáctanos
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default PasosFuncionamiento;
