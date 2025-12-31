import React from "react";
import Image from "next/image";
import Retrofits from "@/assets/Retrofits.png";

function GaleriaVisual() {
    return (
        <section className="bg-white px-6 py-14 sm:py-16 lg:py-20">
            <div className="mx-auto max-w-6xl">
                {/* TITULO */}
                <h2 className="text-center font-extrabold text-[#3A567E] text-2xl sm:text-3xl lg:text-4xl leading-tight tracking-tight">
                    ¿TIEMPO PARA RE CAMBIO RETROFITS EN SUS <br className="hidden sm:block" />
                    EQUIPOS?
                </h2>

                {/* TEXTO */}
                <div className="mx-auto mt-6 max-w-4xl text-[15px] sm:text-base lg:text-lg text-[#0f172a]/85 leading-relaxed space-y-4">
                    <p>
                        Si en su planta Ud tiene equipos de expansión directa DX de más de 10 años{" "}
                        <br className="hidden sm:block" />
                        O agua helada (Chillers) de mas de 25 años...
                        <br />
                        Es tiempo de re cambio.
                    </p>

                    <p>
                        Un retrofit con compresores nuevos + variadores, equipos NUEVOS, pueden
                        bajar consumo eléctrico 25–40%.
                    </p>

                    <p>
                        En DX, cambio a compresores scroll/inverter + controles modernos, de igual manera,
                        equipos nuevos, la mejora energética puede ser de entre un 15–25%.
                    </p>

                    <p>
                        Con gusto le hacemos un análisis técnico-FINANCIERO.
                    </p>

                    <p className="font-semibold">Consúltenos.</p>
                </div>

                {/* IMAGEN */}
                <div className="mt-10 sm:mt-12">
                    <div className="relative w-full flex justify-center">
                        <div
                            className="
                relative w-full
                max-w-[980px]
                h-[360px]        /* móvil */
                sm:h-[520px]     /* tablet */
                lg:h-[620px]     /* laptop/pc */
              "
                        >
                            <Image
                                src={Retrofits}
                                alt="Retrofits en equipos HVAC"
                                fill
                                className="object-contain object-center"
                                placeholder="blur"
                                quality={95}
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 92vw, 980px"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default GaleriaVisual;
