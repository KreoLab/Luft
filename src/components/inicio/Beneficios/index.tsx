import React from "react";
import Image from "next/image";
import ImganeBeneficios from "@/assets/Beneficios.png";

function Beneficios() {
    return (
        <section className="bg-[#FFFFFF]">
            <div className="mx-auto max-w-7xl xl:max-w-[90rem] 2xl:max-w-[96rem] px-4 sm:px-6 lg:px-12 xl:px-10">
                {/* Texto izq + imagen der */}
                <div className="grid items-center gap-8 lg:gap-16 lg:grid-cols-2">
                    {/* Izquierda */}
                    <div>
                        <h2 className="font-extrabold text-[#577DB2] leading-tight text-3xl md:text-5xl lg:text-4xl xl:text-5xl max-w-[22ch]">
                            Instalación rápida y flexible
                        </h2>
                        <p className="mt-6 sm:mt-7 text-[#333333] sm:text-lg max-w-[60ch]">
                            Nuestros sistemas se adaptan fácilmente a naves industriales,
                            talleres, almacenes y espacios abiertos. Sin complicaciones, sin demoras.
                        </p>

                        <div className="mt-8 grid gap-8 sm:grid-cols-2">
                            <div>
                                <h3 className="font-extrabold text-[#2C4260] text-3xl lg:text-2xl">
                                    ¿Qué garantiza?
                                </h3>
                                <p className="mt-3 text-[#333333]">
                                    Que los paneles cumplen con estrictos estándares de emisiones químicas,
                                    asegurando una excelente calidad del aire interior.
                                </p>
                            </div>
                            <div>
                                <h3 className="font-extrabold text-[#2C4260] text-3xl lg:text-2xl">
                                    ¿Por qué es importante?
                                </h3>
                                <p className="mt-3 text-[#333333]">
                                    Esta certificación es reconocida globalmente y monitorea más de 360
                                    compuestos orgánicos volátiles (COVs)
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Derecha (imagen) */}
                    <div className="rounded-2xl overflow-hidden bg-gray-200">
                            <Image
                              src={ImganeBeneficios}
                              alt="Beneficios de elegir Luft"
                              className="h-full w-full object-cover"
                              priority />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Beneficios;
