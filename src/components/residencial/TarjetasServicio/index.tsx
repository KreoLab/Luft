import React from "react";
import Image from "next/image";
import Casa from "@/assets/casa-residencial luft.png";
import Instalacion from "@/assets/instalacion-correcta.png";
import Mantenimiento from "@/assets/mantenimiento-minisplits.jpg";

function TarjetasServicio() {
    return (
        <section className="bg-[#FFFFFF] px-6 py-8">
            <div className="mx-auto max-w-7xl">
                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Tarjeta 1 */}
                    <article className="rounded-2xl bg-[#cedaec] shadow-sm overflow-hidden">
                        <div className="aspect-[16/10] sm:aspect-[4/3] lg:aspect-[16/9] relative">
                            <Image
                                src={Casa}
                                alt="Equipos de Climatización"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="p-6">
                            <h3 className="font-extrabold text-xl text-[#2C4260]">
                                Equipos de AIRE
                                ACONDICIONADO
                                para cada espacio.
                            </h3>
                            <p className="mt-4 text-[#0f172a]/80">
                                En Luft®, entendemos
                                que cada hogar es
                                único, por eso
                                ofrecemos una gama
                                completa de soluciones
                                en CLIMATIZACIÓN,
                                que se adaptan a tu
                                espacio, estilo y
                                necesidades.
                            </p>
                            <div className="mt-6 gap-3">
                                <a href="https://api.whatsapp.com/send?phone=+5510172218&text=Me%20interesa%20su%20servicio%20de%20Equipos%20de%20Climatizaci%C3%B3n%20para%20Cada%20Espacio." className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 bg-[#007BFF] text-white hover:opacity-90 transition mr-6">
                                    Contáctanos
                                </a>
                            </div>
                        </div>
                    </article>

                    {/* Tarjeta 2 */}
                    <article className="rounded-2xl bg-[#cedaec] shadow-sm overflow-hidden">
                        <div className="aspect-[16/10] sm:aspect-[4/3] lg:aspect-[16/9] relative">
                            <Image
                                src={Instalacion}
                                alt="Instalación de equipos HVAC"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="p-6">
                            <h3 className="font-extrabold text-xl text-[#2C4260]">
                                INSTALACIÓN por
                                personal certificado
                                de fábrica.
                            </h3>
                            <p className="mt-4 text-[#0f172a]/80">
                                La instalación de
                                equipos actuales,
                                amigables con el
                                planeta, es esencial
                                para su rendimiento,
                                durabilidad y bajo
                                consumo energético de
                                tu sistema.
                            </p>
                            <div className="mt-6 gap-3">
                                <a
                                    href="https://api.whatsapp.com/send?phone=+5510172218&text=Me%20interesa%20su%20servicio%20de%20Tu%20Clima%20Ideal,%20Instalado%20por%20Profesionales%20de%20Equipos%20HVAC."
                                    className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 bg-[#007BFF] text-white hover:opacity-90 transition mr-6"
                                >
                                    Contáctanos
                                </a>
                            </div>
                        </div>
                    </article>

                    {/* Tarjeta 3 */}
                    <article className="rounded-2xl bg-[#cedaec] shadow-sm overflow-hidden">
                        <div className="aspect-[16/10] sm:aspect-[4/3] lg:aspect-[16/9] relative">
                            <Image
                                src={Mantenimiento}
                                alt="Mantenimiento de minisplits"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="p-6">
                            <h3 className="font-extrabold text-2xl text-[#2C4260]">
                                MANTENIMIENTO
                                preventivo y/o
                                correctivo.
                            </h3>
                            <p className="mt-4 text-[#0f172a]/80">
                                Mantenga su inversión
                                en equipos, y su
                                consumo energético
                                acorde y siempre listos
                                para operar.
                            </p>
                            <div className="mt-6 gap-3">
                                <a
                                    href="https://api.whatsapp.com/send?phone=+5510172218&text=Me%20interesa%20su%20servicio%20de%20Mantenimiento%20Inteligente%20Preventivo%20y%20Correctivo%20de%20Climatizaci%C3%B3n."
                                    className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 bg-[#007BFF] text-white hover:opacity-90 transition mr-6"
                                >
                                    Contáctanos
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
