import React from "react";
import Image from "next/image";
import ImageHero from "@/assets/BannerLuft.png";

function ContactoFacil() {
    return (
        <section className="bg-[#FFFFFF] py-4 px-6 lg:px-20 mt-32">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Texto (derecha en lg) */}
                <div className="order-2 lg:order-2">
                    <p className="text-2xl text-[#577DB2] font-semibold">Conexión</p>
                    <h2 className="mt-2 text-4xl font-extrabold text-[#3A567E]">
                        Contáctanos de manera fácil y rápida
                    </h2>
                    <p className="mt-4 text-lg text-black">
                        Estamos aquí para ayudarte. Conéctate con nosotros a través de WhatsApp y obtén respuestas inmediatas.
                    </p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                            <h3 className="font-bold text-xl md:text-lg lg:text-base xl:text-xl text-[#577DB2]">Sin Formularios</h3>
                            <p className="text-lg md:text-sm xl:text-lg text-black">Comunicación directa y efectiva al instante.</p>
                        </div>
                        <div>
                            <h3 className="font-bold text-xl md:text-lg lg:text-base xl:text-xl text-[#577DB2]">Asistencia Personalizada</h3>
                            <p className="text-lg md:text-base xl:text-lg text-black">Nuestro equipo está listo para atenderte en WhatsApp.</p>
                        </div>
                    </div>

                    <div className="mt-8 gap-4">
                        <a href="https://api.whatsapp.com/send?phone=+5510172218&text=Me%20interesa%20su%20servicio,%20me%20podr%C3%ADa%20ayudar.%20%F0%9F%98%81" className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 bg-[#007BFF] text-white hover:opacity-90 transition mr-4">
                            Contáctanos
                        </a>
                        <a href="https://api.whatsapp.com/send?phone=+4272990214&text=Me%20interesa%20su%20servicio,%20me%20podr%C3%ADa%20ayudar.%20%F0%9F%98%81" className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 border border-[#037AC9]/20 bg-white text-[#007BFF] hover:bg-gray-50 transition">
                            Contáctanos
                        </a>
                    </div>
                </div>

                {/* Imagen (izquierda en lg) */}
                <div className="order-1 lg:order-1 h-72 xl:h-96 rounded-lg flex items-center justify-center">
                    <div className="relative w-full overflow-hidden rounded-2xl bg-gray-200 aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]">
                        <Image
                            src={ImageHero}
                            alt="Proyectos Luft"
                            fill
                            className="object-cover object-center"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1152px"
                            placeholder="blur"
                            priority
                            quality={85}/>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ContactoFacil;
