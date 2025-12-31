import React from "react";
import { VscArchive } from "react-icons/vsc";
import Image from "next/image";
import Enfriamiento from "@/assets/Enfriamiento.png";

function SplitIntro() {
    return (
        <section className="bg-[#FFFFFF] px-6 py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-7xl grid gap-10 lg:grid-cols-2 lg:items-center">
                <div>
                    <span>
                        <VscArchive className="text-[#2C4260]" size={32} />
                    </span>
                    <h2 className="mt-4 font-extrabold text-[#3A567E] text-3xl sm:text-4xl lg:text-5xl leading-tight">
                        Descubre cómo el enfriamiento evaporativo transforma tu entorno y mejora tus resultados
                    </h2>
                    <p className="mt-6 text-[#0f172a]/80 sm:text-lg max-w-xl">
                        Descripción: Los sistemas evaporativos se enfrían de manera eficiente y natural.
                        Con nuestro servicio técnico especializado, garantizamos un entorno productivo y óptimo.
                    </p>
                </div>

                {/* IMAGEN */}
                <div className="rounded-2xl overflow-hidden bg-black/20">
                    <div className="relative aspect-[16/10] md:aspect-[4/3] lg:aspect-[3/2]">
                        <Image
                            src={Enfriamiento}
                            alt="Sistema de enfriamiento evaporativo"
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                            priority
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default SplitIntro;
