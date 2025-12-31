import React from "react";
import Image from "next/image";

import ServicioIndusrialUno from "@/assets/ServicioIndusrial1.jpg";
import ServicioIndusrialDos from "@/assets/ServicioIndusrial2.png";
import ServicioIndusrialTres from "@/assets/ServicioIndusrial3.png";
import MuntersLogo from "@/assets/Munters.png";

function TarjetasServicio() {
    return (
        <section className="bg-[#FFFFFF] px-6 py-8">
            <div className="mx-auto max-w-7xl">
                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* ===================== Tarjeta 1 (MUNTERS) ===================== */}
                    <article className="rounded-2xl bg-[#cedaec] shadow-sm overflow-hidden">
                        <div className="aspect-[16/10] sm:aspect-[4/3] lg:aspect-[16/9] relative">
                            <Image
                                src={ServicioIndusrialUno}
                                alt="Paneles evaporativos Munters"
                                fill
                                className="object-cover"
                                priority={false}
                            />
                        </div>

                        <div className="p-6">
                            {/* ✅ Botón ARRIBA (como pediste) */}
                            <div className="flex justify-start mb-5">
                                <a
                                    href="https://api.whatsapp.com/send?phone=+4272990214&text=Hola,%20necesito%20reemplazo%20de%20media%20evaporativa%20Munters%20(CELdek%206560/5090%20y%20GLASdek%20GX30)."
                                    className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 bg-[#007BFF] text-white hover:opacity-90 transition"
                                >
                                    Necesita reemplazo de CELdek®
                                </a>
                            </div>

                            <h3 className="font-extrabold text-2xl text-[#2C4260]">
                                Reemplazo de media evaporativa CELdek® 6560, 5090 y GLASdek® GX30.
                            </h3>

                            <p className="mt-4 text-[#0f172a]/80">
                                Originales <span className="font-bold">MUNTERS</span>. Certificados UL® y
                                Greenguard para mayor seguridad, calidad y durabilidad.
                            </p>

                            {/* ✅ Logo Munters balanceado (sin cambiar tu diseño) */}
                            <div className="mt-6 flex items-center justify-start">
                                <Image
                                    src={MuntersLogo}
                                    alt="Munters"
                                    className="h-auto w-[140px] sm:w-[160px] lg:w-[170px]"
                                    priority={false}
                                />
                            </div>
                        </div>
                    </article>

                    {/* ===================== Tarjeta 2 (AIRE LAVADO) ===================== */}
                    <article className="rounded-2xl bg-[#cedaec] shadow-sm overflow-hidden">
                        <div className="aspect-[16/10] sm:aspect-[4/3] lg:aspect-[16/9] relative">
                            <Image
                                src={ServicioIndusrialDos}
                                alt="Aire lavado / Bioclimatizadores"
                                fill
                                className="object-cover"
                                priority={false}
                            />
                        </div>

                        <div className="p-6">
                            <h3 className="font-extrabold text-2xl text-[#2C4260]">
                                Aire lavado, bioclimatizadores o spot coolers
                            </h3>

                            <p className="mt-4 text-[#0f172a]/80">
                                No existe método de enfriamiento de aire para grandes espacios abiertos,
                                con la menor inversión inicial y con el costo operativo{" "}
                                <span className="font-bold">MÁS BAJO</span>, que el{" "}
                                <span className="font-bold">ENFRIAMIENTO EVAPORATIVO</span>.
                            </p>

                            <div className="mt-6 gap-3">
                                <a
                                    href="https://api.whatsapp.com/send?phone=+4272990214&text=Hola,%20me%20interesa%20AIRE%20LAVADO%20(Bioclimatizadores%20o%20Spot%20Coolers)."
                                    className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 bg-[#007BFF] text-white hover:opacity-90 transition mr-6"
                                >
                                    AIRE LAVADO
                                </a>
                            </div>
                        </div>
                    </article>

                    {/* ===================== Tarjeta 3 (AIRE ACONDICIONADO) ===================== */}
                    <article className="rounded-2xl bg-[#cedaec] shadow-sm overflow-hidden">
                        <div className="aspect-[16/10] sm:aspect-[4/3] lg:aspect-[16/9] relative">
                            <Image
                                src={ServicioIndusrialTres}
                                alt="Aire acondicionado"
                                fill
                                className="object-cover"
                                priority={false}
                            />
                        </div>

                        <div className="p-6">
                            <h3 className="font-extrabold text-2xl text-[#2C4260]">
                                Aire acondicionado
                            </h3>

                            <ul className="mt-4 space-y-2 text-[#0f172a]/80 list-disc pl-5">
                                <li>FAN &amp; COIL</li>
                                <li>VRF, VRV, Mini VRF</li>
                                <li>UNIDADES PAQUETE</li>
                                <li>PTAC’s</li>
                                <li>CHILLERS</li>
                            </ul>

                            <div className="mt-6 gap-3">
                                <a
                                    href="https://api.whatsapp.com/send?phone=+4272990214&text=Hola,%20me%20interesa%20AIRE%20ACONDICIONADO%20(Fan%20%26%20Coil,%20VRF/VRV,%20Paquete,%20PTAC,%20Chillers)."
                                    className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 bg-[#007BFF] text-white hover:opacity-90 transition mr-6"
                                >
                                    AIRE ACONDICIONADO
                                </a>
                            </div>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
}

export default TarjetasServicio;
