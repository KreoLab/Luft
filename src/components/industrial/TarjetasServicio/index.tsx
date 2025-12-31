import React from "react";
import Image from "next/image";

import ServicioIndusrialUno from "@/assets/GLASGX30.jpg";
import ServicioIndusrialDos from "@/assets/LavadoraEconoclimas.jpg";
import ServicioIndusrialTres from "@/assets/Marcas.png";

function TarjetasServicio() {
    return (
        <section className="bg-[#FFFFFF] px-6 py-10 sm:py-12">
            <div className="mx-auto max-w-7xl">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {/* =========================
              CARD 1 - Paneles Munters
          ========================== */}
                    <article className="rounded-2xl bg-[#cedaec] shadow-sm overflow-hidden flex flex-col">
                        {/* “Marco” superior como tu estilo */}
                        <div className="p-5 sm:p-6">
                            <div className="rounded-2xl bg-white overflow-hidden">
                                <div className="relative h-[210px] sm:h-[240px] lg:h-[240px]">
                                    <Image
                                        src={ServicioIndusrialUno}
                                        alt="Paneles evaporativos Munters"
                                        fill
                                        className="object-contain object-center p-4"
                                        priority={false}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Texto */}
                        <div className="px-6 pb-6 flex-1 flex flex-col">
                            <h3 className="font-extrabold text-[#2C4260] text-xl sm:text-2xl leading-tight">
                                Reemplazo de media evaporativa
                                <br />
                                CELdek® 6560, 5090 y GLASdek® GX30, GX40
                            </h3>

                            <p className="mt-4 text-[#0f172a]/80 text-sm sm:text-base leading-relaxed">
                                Originales <span className="font-semibold">MUNTERS</span>. Certificados UL® y
                                Greenguard. No se arriesgue adquiriendo imitación.
                            </p>

                            {/* Botón arriba (como pediste) */}
                            <div className="mt-5">
                                <a
                                    href="https://api.whatsapp.com/send?phone=+4272990214&text=Hola%2C%20necesito%20reemplazo%20de%20media%20evaporativa%20Munters%20(CELdek%20%2F%20GLASdek)."
                                    className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 bg-[#007BFF] text-white hover:opacity-90 transition"
                                >
                                    Necesito reemplazo
                                </a>
                            </div>

                            {/* Separador flexible para empujar footer */}
                            <div className="flex-1" />

                            {/* “Foot” tipo PPT (etiqueta sutil) */}
                            <div className="mt-6 rounded-xl bg-[#0b2f6e] text-white px-4 py-3 text-center">
                                <p className="text-[12px] sm:text-sm font-semibold leading-snug">
                                    Originales, fabricados por Munters
                                </p>
                            </div>
                        </div>
                    </article>

                    {/* =========================
              CARD 2 - Aire Lavado / ULAs
          ========================== */}
                    <article className="rounded-2xl bg-[#cedaec] shadow-sm overflow-hidden flex flex-col">
                        <div className="p-5 sm:p-6">
                            <div className="rounded-2xl bg-white overflow-hidden">
                                <div className="relative h-[210px] sm:h-[240px] lg:h-[240px]">
                                    <Image
                                        src={ServicioIndusrialDos}
                                        alt="ULAs / Unidades de Aire Lavado"
                                        fill
                                        className="object-contain object-center p-4"
                                        priority={false}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="px-6 pb-6 flex-1 flex flex-col">
                            <h3 className="font-extrabold text-[#2C4260] text-xl sm:text-2xl leading-tight">
                                ULA’s Unidades de Aire Lavado
                            </h3>

                            <p className="mt-4 text-[#0f172a]/80 text-sm sm:text-base leading-relaxed">
                                Diseñadas para cada proyecto (se fabrican a la medida). Descargas de aire hacia
                                abajo, hacia un lado y hacia arriba, acorde al proyecto.
                            </p>

                            <p className="mt-3 text-[#0f172a]/80 text-sm sm:text-base leading-relaxed">
                                Motores y ventiladores certificados. Garantía CELdek® Munters. Fabricadas en México.
                            </p>

                            <div className="mt-6">
                                <a
                                    href="https://api.whatsapp.com/send?phone=+4272990214&text=Hola%2C%20quiero%20cotizar%20una%20ULA%20(Unidad%20de%20Aire%20Lavado)%20a%20la%20medida."
                                    className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 bg-[#007BFF] text-white hover:opacity-90 transition"
                                >
                                    Contáctanos
                                </a>
                            </div>

                            <div className="flex-1" />

                            <div className="mt-6 rounded-xl bg-[#0b2f6e] text-white px-4 py-3 text-center">
                                <p className="text-[12px] sm:text-sm font-semibold leading-snug">
                                    Aire lavado diseñado para tu proyecto
                                </p>
                            </div>
                        </div>
                    </article>

                    {/* =========================
              CARD 3 - Aire Acondicionado (solo marcas)
          ========================== */}
                    <article className="rounded-2xl bg-[#cedaec] shadow-sm overflow-hidden flex flex-col">
                        {/* Header sin imagen, pero con “bloque” superior como tarjeta */}
                        <div className="p-5 sm:p-6">
                            <div className="rounded-2xl bg-white overflow-hidden p-5 sm:p-6">
                                <p className="text-center font-extrabold text-[#2C4260] text-xl sm:text-2xl">
                                    Aire Acondicionado
                                </p>

                                <p className="mt-3 text-center text-[#0f172a]/70 text-sm sm:text-base font-semibold">
                                    Distribuidores autorizados de:
                                </p>

                                <div className="mt-5 flex justify-center">
                                    <Image
                                        src={ServicioIndusrialTres}
                                        alt="Marcas Panasonic Daikin Trane"
                                        className="h-auto w-[210px] sm:w-[240px] lg:w-[250px]"
                                        priority={false}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="px-6 pb-6 flex-1 flex flex-col">
                            <ul className="mt-1 space-y-2 text-[#0f172a]/80 text-sm sm:text-base">
                                <li className="flex gap-2">
                                    <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-[#2C4260]" />
                                    <span className="font-semibold">Unidades Paquete</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-[#2C4260]" />
                                    <span className="font-semibold">Sistemas Divididos</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-[#2C4260]" />
                                    <span className="font-semibold">
                    Refrigerante Variable: <span className="font-normal">VRV, VRF o Mini VRF</span>
                  </span>
                                </li>
                            </ul>

                            <div className="mt-6">
                                <a
                                    href="https://api.whatsapp.com/send?phone=+4272990214&text=Hola%2C%20quiero%20cotizar%20un%20proyecto%20de%20Aire%20Acondicionado%20(Panasonic%20%2F%20Daikin%20%2F%20Trane)."
                                    className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 bg-[#007BFF] text-white hover:opacity-90 transition"
                                >
                                    Cuéntanos tu proyecto
                                </a>
                            </div>

                            <div className="flex-1" />

                            <div className="mt-6 rounded-xl bg-[#0b2f6e] text-white px-4 py-3 text-center">
                                <p className="text-[12px] sm:text-sm font-semibold leading-snug">
                                    Soluciones HVAC para residencial, comercial e industrial
                                </p>
                            </div>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
}

export default TarjetasServicio;
