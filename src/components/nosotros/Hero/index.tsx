import React from "react";
import Image from "next/image";

import ImageHero from "@/assets/BannerLuft.png";
import Certificado1 from "@/assets/Certificado1.png";
import Certificado2 from "@/assets/Certificado2.png";

function Hero() {
    return (
        <section className="bg-white px-6 lg:px-16">
            <div className="mx-auto max-w-7xl flex flex-col gap-10 lg:gap-12 py-8 lg:py-12">

                {/* Banner */}
                <div className="relative w-full overflow-hidden rounded-2xl bg-gray-200 aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]">
                    <Image
                        src={ImageHero}
                        alt="Proyectos Luft"
                        fill
                        className="object-cover object-center"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1152px"
                        placeholder="blur"
                        priority
                        quality={85}
                    />
                </div>

                {/* Certificados */}
                <div className="w-full">
                    <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
                        {/* Certificado 1 */}
                        <div className="flex justify-center">
                            <div className="relative w-full max-w-[520px] overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/10">
                                <div className="relative h-[180px] sm:h-[220px] md:h-[230px] lg:h-[240px]">
                                    <Image
                                        src={Certificado1}
                                        alt="Certificado 1"
                                        fill
                                        className="object-contain p-3"
                                        sizes="(max-width: 768px) 100vw, 520px"
                                        quality={95}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Certificado 2 */}
                        <div className="flex justify-center">
                            <div className="relative w-full max-w-[520px] overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/10">
                                <div className="relative h-[180px] sm:h-[220px] md:h-[230px] lg:h-[240px]">
                                    <Image
                                        src={Certificado2}
                                        alt="Certificado 2"
                                        fill
                                        className="object-contain p-3"
                                        sizes="(max-width: 768px) 100vw, 520px"
                                        quality={95}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Texto opcional abajo (si quieres) */}
                    {/* <p className="mt-4 text-center text-sm text-slate-600">
            Certificaciones y reconocimientos oficiales.
          </p> */}
                </div>

            </div>
        </section>
    );
}

export default Hero;
