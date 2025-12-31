import React from "react";
import Image, { StaticImageData } from "next/image";

import IconoRojo from "@/assets/Icono-Rojo.png";
import Marcas from "@/assets/Marcas.png";
import Munters from "@/assets/Munters.png";

import ProductoUno from "@/assets/ProductoUno.png";
import ProductoDos from "@/assets/ProductoDos.png";
import ProductoTres from "@/assets/ProductoTres.png";

type PPTCardProps = {
    img: StaticImageData;
    imgAlt: string;
    blueLabel?: React.ReactNode;
    showMuntersLogo?: boolean;
    showBrandsBlock?: boolean;
    showRedBubble?: boolean;
};

function PPTCard({
                     img,
                     imgAlt,
                     blueLabel,
                     showMuntersLogo = true,
                     showBrandsBlock = false,
                     showRedBubble = false,
                 }: PPTCardProps) {
    return (
        <article className="relative rounded-[28px] bg-[#d9d9d9] px-5 pt-5 pb-6 shadow-sm hover:shadow-md transition h-full flex flex-col">

            {/* Burbuja roja */}
            {showRedBubble && (
                <div className="absolute -top-6 right-5 z-10">
                    <div className="relative">
                        <div className="h-[96px] w-[96px] sm:h-[110px] sm:w-[110px] rounded-full bg-[#e01010] grid place-items-center p-3 text-center shadow">
                            <p className="text-[10px] sm:text-[11px] font-extrabold leading-tight text-white">
                                Si tu <br />
                                deshumidificador <br />
                                es fabricación <br />
                                2015 o anterior, <br />
                                necesitará un <br />
                                RETROFIT, <br />
                                pronto!
                            </p>
                        </div>
                        <Image
                            src={IconoRojo}
                            alt="Icono"
                            className="absolute -bottom-3 -left-3 h-8 w-8 opacity-0"
                        />
                    </div>
                </div>
            )}

            {/* Imagen */}
            <div className="relative w-full overflow-hidden rounded-[18px] bg-white">
                <div className="relative h-[260px] sm:h-[300px] lg:h-[320px]">
                    <Image
                        src={img}
                        alt={imgAlt}
                        fill
                        className="object-contain object-center p-4"
                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        placeholder="blur"
                        quality={90}
                    />
                </div>
            </div>

            {/* Barra azul corregida */}
            {blueLabel && (
                <div
                    className="
                        mt-4
                        rounded-[12px]
                        bg-[#0b2f6e]
                        px-5
                        py-4
                        min-h-[96px]
                        flex
                        items-center
                        justify-center
                        text-center
                    "
                >
                    <div className="text-[12px] sm:text-[13px] leading-snug text-white font-semibold">
                        {blueLabel}
                    </div>
                </div>
            )}

            {/* Logos marcas */}
            {showBrandsBlock && (
                <div className="mt-6 flex justify-center">
                    <Image
                        src={Marcas}
                        alt="Marcas"
                        className="w-[170px] sm:w-[190px]"
                    />
                </div>
            )}

            {/* Logo Munters */}
            {showMuntersLogo && (
                <div className="mt-auto pt-6 flex justify-center">
                    <Image
                        src={Munters}
                        alt="Munters"
                        className="w-[160px] sm:w-[185px] lg:w-[200px]"
                    />
                </div>
            )}
        </article>
    );
}

export default function Productos() {
    return (
        <section>
            <div className="mx-auto max-w-7xl xl:max-w-[90rem] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">

                {/* Títulos */}
                <div className="text-center max-w-4xl mx-auto">
                    <h1 className="font-extrabold tracking-tight text-[#577DB2] text-xl md:text-2xl mb-4">
                        Con más de 10 años de experiencia, distribuimos paneles evaporativos
                        CELdek® y GLASdek® GX30, fabricados por MUNTERS en México y sistemas
                        de aire acondicionado diseñados bajo los más altos estándares internacionales.
                    </h1>

                    <h1 className="font-extrabold tracking-tight text-[#577DB2] text-xl md:text-2xl">
                        Clientes industriales confían en nosotros. Ahora, llevamos esa misma
                        tecnología y compromiso a hogares, hoteles, negocios e industria,
                        ofreciendo soluciones inteligentes de climatización.
                    </h1>
                </div>

                {/* Grid */}
                <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">

                    {/* Card 1 */}
                    <PPTCard
                        img={ProductoUno}
                        imgAlt="Munters CELdek"
                        blueLabel={
                            <>
                                CELdek® 6560 <br />
                                CELdek® 5090 <br />
                                GLASdek® GX30, GX40 <br />
                                <span className="font-normal opacity-90">
                                    Originales, fabricados por
                                </span>
                            </>
                        }
                    />

                    {/* Card 2 */}
                    <PPTCard
                        img={ProductoDos}
                        imgAlt="MHA-12-12"
                        showBrandsBlock
                    />

                    {/* Card 3 */}
                    <div className="md:col-span-2 lg:col-span-2 xl:col-span-1 flex justify-center">
                        <div className="w-full md:max-w-[420px] lg:max-w-[440px] xl:max-w-none">
                            <PPTCard
                                img={ProductoTres}
                                imgAlt="Deshumidificadores"
                                blueLabel={
                                    <>
                                        DESHUMIDIFICADORES <br />
                                        DESECANTES Y <br />
                                        REFRACCIONES
                                    </>
                                }
                                showRedBubble
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
