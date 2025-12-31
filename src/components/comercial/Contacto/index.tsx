import React from "react";
import Link from "next/link";
import Image from "next/image";
import ImageHero from "@/assets/BannerComercial.png";

function Contacto() {
    return (
        <section className="bg-white py-14 sm:py-16 lg:py-20 px-6 lg:px-20">
            <div className="mx-auto max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

                    {/* TEXTO */}
                    <div>
                        <p className="text-sm font-semibold text-[#3A567E]">Contactos</p>

                        <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#577DB2]">
                            Contáctanos
                        </h2>

                        <p className="mt-4 text-gray-700">
                            Estamos aquí para ayudarte en lo que necesites.
                        </p>

                        <div className="mt-8 space-y-7">
                            <div>
                                <h3 className="font-extrabold text-[#2C4260]">Correos</h3>
                                <div className="mt-2 flex flex-col">
                                    <Link href="mailto:ventas@luft.com.mx" className="underline">
                                        ventas@luft.com.mx
                                    </Link>
                                    <Link href="mailto:ventas1@luft.com.mx" className="underline">
                                        ventas1@luft.com.mx
                                    </Link>
                                </div>
                            </div>

                            <div>
                                <h3 className="font-extrabold text-[#2C4260]">Teléfonos</h3>
                                <div className="mt-2 flex flex-col">
                                    <Link href="tel:+525510172218" className="underline">
                                        +52 55 1017 2218
                                    </Link>
                                    {/*
                                    <Link href="tel:+524272990214" className="underline">
                                        +52 427 299 0214
                                    </Link>
                                    */}
                                </div>
                            </div>

                            <div>
                                <h3 className="font-extrabold text-[#2C4260]">Dirección</h3>
                                <p className="mt-2 text-gray-700 leading-relaxed">
                                    Circuito San Juan No. 138 (entre Tasquillo y Matamoros),
                                    Col. Granjas Banthí Sección Solares, CP. 76804,
                                    San Juan del Río, Querétaro, México.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* IMAGEN */}
                    <div className="w-full">
                        <div
                            className="
                relative w-full
                h-[260px]        /* celular */
                sm:h-[320px]     /* tablet */
                md:h-[360px]     /* tablet grande */
                lg:h-[400px]     /* laptop */
                xl:h-[440px]     /* desktop */
              "
                        >
                            <Image
                                src={ImageHero}
                                alt="Instalaciones Luft"
                                fill
                                className="object-cover object-[center_90%]"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                priority
                                quality={95}
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Contacto;
