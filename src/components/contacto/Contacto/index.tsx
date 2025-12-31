import React from "react";
import Link from "next/link";
import Image from "next/image";
import ImageContacto from "@/assets/Contacto-Imagen.jpg";

function Contacto() {
    return (
        <section className="bg-[#FFFFFF] py-16 px-6 lg:px-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                {/* Texto */}
                <div>
                    <p className="text-sm font-semibold text-[#3A567E]">Contactos</p>
                    <h2 className="mt-2 text-4xl font-extrabold  text-[#577DB2]">Contáctanos</h2>
                    <p className="mt-4 text-gray-700">Estamos aquí para ayudarte en lo que necesites.</p>

                    <div className="mt-8 space-y-6">
                        <div className="flex flex-col">
                            <h3 className="font-bold">Correos</h3>
                            <Link href="mailto:ventas@luft.com.mx" className="underline hover:opacity-80">
                                ventas@luft.com.mx
                            </Link>
                            <Link href="mailto:ventas1@luft.com.mx" className="underline hover:opacity-80">
                                ventas1@luft.com.mx
                            </Link>
                        </div>
                        <div>
                            <h3 className="font-bold">Teléfonos</h3>
                            <p className="text-gray-700 flex flex-col">
                                <Link href="tel:+525510172218" className="underline hover:opacity-80">
                                    - 1 +52 55-1017-2218
                                </Link>
                                {/*
                                <Link href="tel:+524272990214" className="underline hover:opacity-80">
                                    - +52 427-299-0214
                                </Link>
                                */}
                            </p>
                        </div>
                        <div>
                            <h3 className="font-bold">locacion</h3>
                            <p className="text-gray-700">Circuito San Juan No. 138 (entre Tasquillo y Matamoros) Col.
                                Granjas Banthí Sección Solares CP. 76804, San Juan del Río,
                                Querétaro. México.</p>
                        </div>
                    </div>
                </div>

                {/* Imagen */}
                <div className="bg-gray-300 w-full h-72 rounded-lg flex items-center justify-center">
                    <div className="relative w-full overflow-hidden rounded-2xl bg-gray-200 aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]">
                        <Image
                            src={ImageContacto}
                            alt="Proyectos Luft"
                            fill
                            className="object-cover object-center"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1152px"
                            placeholder="blur"
                            priority
                            quality={85}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Contacto;
