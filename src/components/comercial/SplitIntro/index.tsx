import React from "react";
import { VscArchive } from "react-icons/vsc";

function SplitIntro() {
    return (
        <section className="bg-[#FFFFFF] px-6 py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-7xl grid gap-10 lg:grid-cols-2 lg:items-center">
                <div>
                    <span> <VscArchive className="text-[#2C4260]" size={32} /> </span>
                    <h2 className="mt-4 font-extrabold text-[#3A567E] text-3xl sm:text-4xl lg:text-5xl leading-tight">
                        Descubre cómo el Servicio 1 transforma tu experiencia y mejora tus resultados.
                    </h2>
                    <p className="mt-6 text-[#0f172a]/80 sm:text-lg max-w-xl">
                        El Servicio 1 ofrece soluciones personalizadas que optimizan tus procesos. Con
                        nuestra atención al cliente excepcional, garantizamos una experiencia fluida y satisfactoria.
                    </p>
                </div>

                <div className="rounded-2xl overflow-hidden bg-black/20">
                    <div className="aspect-[16/10] md:aspect-[4/3] lg:aspect-[3/2]" />
                </div>
            </div>
        </section>
    );
}

export default SplitIntro;
