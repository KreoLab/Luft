import React from "react";
import Image from "next/image";
import ImageContacto from "@/assets/Contacto-Imagen.jpg";

function Contacto() {
    return (
        <section className="bg-[#FFFFFF]">
            <div className="mx-auto max-w-7xl xl:max-w-[90rem] 2xl:max-w-[96rem] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
                {/* Grid principal */}
                <div className="grid gap-10 lg:gap-12 lg:grid-cols-2 items-center">
                    {/* Texto */}
                    <div>
                        <h2 className="font-extrabold text-[#577DB2] tracking-[-0.02em] text-4xl sm:text-5xl lg:text-6xl leading-[1.05] sm:leading-[1.05] lg:leading-[1.05]">
                            Contáctanos para ayudarte
                        </h2>

                        <p className="mt-5 sm:mt-6 text-[#333333] sm:text-lg max-w-2xl">
                            Descubre nuestros servicios y obtén más información de manera
                            rápida y sencilla.
                        </p>

                        <p className="mt-5 sm:mt-6 text-[#333333] sm:text-lg max-w-2xl">
                            - <strong>Horario de Atención:</strong> Lunes – Viernes : 8:00 am – 18:00 Hrs <br />
                            Sábado y Domingo CLOSED
                        </p>

                        <p className="mt-5 sm:mt-6 text-[#333333] sm:text-lg max-w-2xl">
                            - <strong>Dirección:</strong> Circuito San Juan No. 138 (entre Tasquillo y Matamoros) Col.
                            Granjas Banthí Sección Solares CP. 76804, San Juan del Río, Querétaro. México.

                        </p>


                        {/* Botones */}
                        <div className="mt-6 gap-3">
                            <a href="https://api.whatsapp.com/send?phone=+5510172218&text=Me%20interesa%20su%20servicio,%20me%20podr%C3%ADa%20ayudar.%20%F0%9F%98%81" className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 mr-4 bg-[#007BFF] text-white hover:opacity-90 transition">
                                Contáctanos
                            </a>
                            <a href="https://api.whatsapp.com/send?phone=+4272990214&text=Me%20interesa%20su%20servicio,%20me%20podr%C3%ADa%20ayudar.%20%F0%9F%98%81" className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 border border-[#037AC9]/20 bg-white text-[#007BFF] hover:bg-gray-50 transition">
                                Contáctanos
                            </a>
                        </div>
                    </div>

                    {/* Imagen / Placeholder */}
                    <div className="rounded-2xl overflow-hidden bg-gray-200">
                        <div className="relative w-full overflow-hidden rounded-2xl bg-gray-200 aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]">
                            <Image
                                src={ImageContacto}
                                alt="Proyectos Luft"
                                fill
                                className="object-cover object-center"
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1152px"
                                placeholder="blur"
                                priority
                                quality={85}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Contacto;
