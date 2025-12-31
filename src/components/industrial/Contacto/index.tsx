import React from "react";
import Link from "next/link";
import Image from "next/image";
import LuftCieloUno from "@/assets/LuftCieloUno.png";
import LuftCieloDos from "@/assets/LuftCieloDos.png";

function Contacto() {
    return (
        <section className="bg-white py-12 sm:py-14 lg:py-16 px-6 lg:px-20">
            <div className="mx-auto max-w-6xl">
                {/* IMÁGENES ARRIBA */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                    {/* Imagen 1 */}
                    <div className="relative w-full overflow-hidden rounded-md">
                        <div className="relative w-full aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5]">
                            <Image
                                src={LuftCieloUno}
                                alt="Instalaciones Luft 1"
                                fill
                                className="object-cover object-center"
                                placeholder="blur"
                                quality={90}
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 520px"
                                priority
                            />
                        </div>
                    </div>

                    {/* Imagen 2 */}
                    <div className="relative w-full overflow-hidden rounded-md">
                        <div className="relative w-full aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5]">
                            <Image
                                src={LuftCieloDos}
                                alt="Instalaciones Luft 2"
                                fill
                                className="object-cover object-center"
                                placeholder="blur"
                                quality={90}
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 520px"
                            />
                        </div>
                    </div>
                </div>

                {/* TEXTO ABAJO */}
                <div className="mt-10 sm:mt-12">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
                        Contáctanos
                    </h2>

                    <p className="mt-4 text-base text-gray-700">
                        Estamos aquí para ayudarte en lo que necesites.
                    </p>

                    <div className="mt-8 space-y-8">
                        {/* Correos */}
                        <div>
                            <h3 className="font-extrabold text-[#111827]">Correos</h3>
                            <div className="mt-2 flex flex-col">
                                <Link
                                    href="mailto:ventas@luft.com.mx"
                                    className="text-[#1D4ED8] font-semibold hover:opacity-80"
                                >
                                    ventas@luft.com.mx
                                </Link>
                                <Link
                                    href="mailto:ventas1@luft.com.mx"
                                    className="text-[#1D4ED8] font-semibold hover:opacity-80"
                                >
                                    ventas1@luft.com.mx
                                </Link>
                            </div>
                        </div>

                        {/* Teléfonos (✅ oculto el 427...) */}
                        <div>
                            <h3 className="font-extrabold text-[#111827]">Teléfonos:</h3>
                            <div className="mt-2 flex flex-col">
                                <Link
                                    href="tel:+525510172218"
                                    className="text-[#1D4ED8] font-semibold hover:opacity-80"
                                >
                                    +52 (55) 1017 2218
                                </Link>
                            </div>
                        </div>

                        {/* Dirección */}
                        <div>
                            <h3 className="font-extrabold text-[#111827]">Dirección</h3>
                            <p className="mt-2 text-gray-800 leading-relaxed">
                                Circuito San Juan No. 138 (entre calles retorno Tasquillo y Matamoros)
                                <br />
                                Colonia SOLARES Banthí. CP. 76804, San Juan del Río, Querétaro.
                                <br />
                                México.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Contacto;
