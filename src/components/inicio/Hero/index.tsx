import React from "react";
import Image from "next/image";
import ImageHero from "@/assets/Hero-Inicio.png";

function Hero() {
    return (
        <div className="bg-[#FFFFFF]">
            <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 lg:pt-14">
                {/* Texto */}
                <div className="text-center max-w-3xl mx-auto pt-14 md:pt-20">
                    <h2 className="text-[#3A567E] font-semibold text-xl mt-4 mb-4">
                        Ayudamos a crear ambientes confortables donde los humanos puedan vivir, trabajar, dormir y a eficientizar procesos industriales.
                    </h2>

                    <h1 className="font-extrabold tracking-tight text-[#577DB2] text-2xl md:text-3xl">
                        SOMOS EXPERTOS EN AIRE ACONDICIONADO,
                    </h1>

                    <h3 className="text-[#203046] font-semibold text-lg mt-3">
                        Comprometidos con la SALUD, PRODUCTIVIDAD y BIENESTAR de las personas.
                    </h3>

                    <p className="mt-4 text-[#333333] sm:text-lg">
                        Trabajamos día a día con principios éticos y de calidad que rigen a las economías más poderosas del mundo.
                    </p>

                    <p className="mt-4 text-[#333333] sm:text-lg">
                        Nuestras soluciones están alineadas a los estándares ASHRAE®, garantizando desempeño, eficiencia energética y confort térmico.

                    </p>

                    <p className="mt-4 text-[#333333] sm:text-lg">
                        Platícanos como te podemos ayudar…
                    </p>

                    <div className="relative w-full overflow-hidden rounded-2xl mt-6 h-[460px] sm:h-[560px] lg:h-[620px]">
                        <Image src={ImageHero} alt="Proyectos Luft" fill
                               className="object-contain object-center p-2 sm:p-3 lg:p-4 scale-[1.05] sm:scale-[1.08] lg:scale-[1.1]"
                               sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1152px"
                               placeholder="blur"
                               priority
                               quality={90}/>
                    </div>

                    {/* Botones */}
                    <div className="mt-6 flex items-center justify-center gap-3">
                        <a href="https://api.whatsapp.com/send?phone=+5510172218&text=Me%20interesa%20el%20GLASdek%20GX30,%20GX40.%20%F0%9F%98%81" className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 bg-[#007BFF] text-white hover:opacity-90 transition">
                            Contáctanos
                        </a>
                        <a
                            href="/nosotros"
                            className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 border border-[#037AC9]/20 bg-white text-[#007BFF] hover:bg-gray-50 transition"
                        >
                            Conócenos
                        </a>
                    </div>
                </div>


            </section>
        </div>
    );
}

export default Hero;
