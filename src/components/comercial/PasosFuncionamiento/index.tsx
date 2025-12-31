import React from "react";
import Image from "next/image";
import { PiThermometerColdDuotone } from "react-icons/pi";
import { MdInvertColors } from "react-icons/md";
import { GiThermometerCold } from "react-icons/gi";

import Moviocool from "@/assets/MovicoolXL200.png";
import Esquema from "@/assets/EsquemaAire.jpg";

function PasosFuncionamiento() {
    return (
        <section className="bg-white px-6 py-12 sm:py-16 lg:py-20">
            <div className="mx-auto max-w-6xl">
                {/* Título */}
                <h2 className="text-center font-extrabold text-[#3A567E] text-2xl sm:text-3xl lg:text-4xl tracking-tight leading-tight">
                    Beneficios del enfriamiento evaporativo para
                    <br className="hidden sm:block" />
                    entornos comerciales
                </h2>

                {/* ✅ GRID PRINCIPAL */}
                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12 items-start">
                    {/* ✅ BLOQUE IZQUIERDO (Col1 + Col2 + Esquema) */}
                    <div className="md:col-span-2 lg:col-span-2">
                        {/*
              - Mobile: 1 columna
              - Tablet (md): 2 columnas (texto izquierda, esquema derecha)
              - Laptop+ (lg): vuelve a 2 columnas para Col1+Col2, y el esquema baja debajo (col-span-2)
            */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 items-start">
                            {/* Col 1 */}
                            <article className="text-center">
                                <div className="flex justify-center">
                                    <PiThermometerColdDuotone className="text-[#3A567E]" size={52} />
                                </div>

                                <h3 className="mt-5 font-extrabold text-xl sm:text-2xl text-[#2C4260] leading-tight">
                                    Soluciones diseñadas para el comercio.
                                </h3>

                                <p className="mt-4 text-sm sm:text-base text-[#0f172a]/75 leading-relaxed">
                                    Mayor eficiencia de enfriamiento, menos desperdicio energético, grandes cantidades de aire.
                                    Tecnologías adaptadas a entornos exigentes como supermercados, centros de reunión,
                                    escuelas, gimnasios, restaurantes, salones de fiestas, áreas de fumadores, etc.
                                </p>

                                <p className="mt-4 text-sm sm:text-base text-[#0f172a]/75 leading-relaxed">
                                    Los recintos quedan en presión positiva, evitando el ingreso de contaminantes.
                                </p>
                            </article>

                            {/* Col 2 */}
                            <article className="text-center">
                                <div className="flex justify-center">
                                    <MdInvertColors className="text-[#3A567E]" size={52} />
                                </div>

                                <h3 className="mt-5 font-extrabold text-xl sm:text-2xl text-[#2C4260] leading-tight">
                                    Ventajas que nos diferencian
                                </h3>

                                <p className="mt-4 text-sm sm:text-base text-[#0f172a]/75 leading-relaxed">
                                    Spot coolers más livianos y resistentes. Fabricados en polipropileno de alta resistencia.
                                    La mayor durabilidad. Bajo mantenimiento.
                                </p>

                                <p className="mt-4 text-sm sm:text-base text-[#0f172a]/75 leading-relaxed">
                                    Mandos remotos inalámbricos a distancia, donde se puede operar como cajas de ventilación o aire lavado.
                                </p>

                                <p className="mt-4 text-sm sm:text-base text-[#0f172a]/75 leading-relaxed">
                                    El mayor volumen de flujo de aire, al menor consumo energético. CFM / KWH
                                </p>
                            </article>

                            {/* ✅ ESQUEMA:
                  - Tablet (md): a la derecha del texto (porque está dentro del subgrid)
                  - Laptop (lg): baja abajo ocupando las 2 columnas (lg:col-span-2)
              */}
                            <div className="md:col-span-2 lg:col-span-2">
                                <div className="relative w-full overflow-hidden rounded-xl border border-slate-200 bg-white">
                                    {/* Ajuste de proporción para que no deje aire */}
                                    <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/7]">
                                        <Image
                                            src={Esquema}
                                            alt="Esquema de enfriamiento evaporativo"
                                            fill
                                            className="object-cover"
                                            placeholder="blur"
                                            quality={90}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Col 3 */}
                    <article className="text-center lg:row-span-2">
                        <div className="flex justify-center">
                            <GiThermometerCold className="text-[#3A567E]" size={52} />
                        </div>

                        <h3 className="mt-5 font-extrabold text-xl sm:text-2xl text-[#2C4260] leading-tight">
                            Eficiencia energética, amigable con el planeta
                        </h3>

                        {/* Imagen producto */}
                        <div className="mt-6 flex justify-center">
                            <div className="relative w-[210px] sm:w-[240px] lg:w-[250px] aspect-square">
                                <Image
                                    src={Moviocool}
                                    alt="MoviCool XL200"
                                    fill
                                    className="object-contain"
                                    placeholder="blur"
                                    quality={90}
                                />
                            </div>
                        </div>

                        <p className="mt-5 text-sm sm:text-base text-[#0f172a]/75 leading-relaxed">
                            Confíe en los <span className="font-semibold">EXPERTOS</span>.
                        </p>

                        <p className="mt-3 text-sm sm:text-base text-[#0f172a]/75 leading-relaxed">
                            Paneles Munters CELdek® y GLASdek® con certificado UL® GREENGUARD GOLD.
                        </p>

                        <p className="mt-3 text-sm sm:text-base text-[#0f172a]/75 leading-relaxed">
                            Adiós a aromas insoportables, alergias y a la baja capacidad de enfriamiento de las lavadoras de aire.
                        </p>

                        <p className="mt-3 text-sm sm:text-base text-[#0f172a]/75 leading-relaxed">
                            Aire <span className="font-semibold">NUEVO</span>, fresco, todo el tiempo en recintos.
                        </p>
                    </article>
                </div>
            </div>
        </section>
    );
}

export default PasosFuncionamiento;
