import React from "react";
import Image from "next/image";
import { FaHouse } from "react-icons/fa6";
import { FaBuilding } from "react-icons/fa";
import { MdFactory } from "react-icons/md";

function Hero() {
    return (
        <section className="bg-white">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10">

                {/* TEXTO SUPERIOR */}
                <div className="mx-auto max-w-3xl text-center sm:text-base md:text-lg lg:text-xl leading-relaxed text-slate-600 mt-16 md:mt-20">
                    <p>
                        Contamos con un equipo experto que trabaja bajo estándares internacionales ASHRAE®,
                        ofreciendo de <span className="font-semibold text-slate-700">suministro de equipos</span> hasta
                        la <span className="font-semibold text-slate-700">instalación integral</span> en proyectos
                        llave en mano.
                    </p>
                    <p className="mt-3">
                        Además, brindamos asesoría financiera y estudios de factibilidad para la modernización
                        (retrofit’s) de equipos con más de diez años de operación, garantizando ahorros significativos
                        en energía, combustible y mantenimiento.
                    </p>
                    <p className="mt-3">
                        Con presencia en San Juan del Río, Querétaro, y Ciudad de México, atendemos proyectos en todo
                        el país con el respaldo y la confianza de nuestros clientes.
                    </p>
                </div>

                {/* BLOQUE CTA (como el banner turquesa) */}

                {/*
                <div className="mt-8 rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">

                </div>
                */}

                {/* CONTENIDO INFERIOR */}
                <div className="mt-8 grid gap-8 md:grid-cols-[1.4fr_0.9fr]">
                    {/* LISTA IZQUIERDA */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-6">
                        <ul className="space-y-3 text-base text-slate-600">
                            {[
                                "CHILLERS",
                                "Unidades PAQUETE",
                                "Sistemas DIVIDIDOS",
                                "PTAC’s",
                                "Multi y mini splits",
                                "Sistemas de refrigerante variable: VRV, VRF, mini VRF",
                                "Deshumidificadores Desecantes",
                                "Máquinas aire lavado U.L.A. Unidades de aire lavado, fijas o portátiles",
                                "Refacciones (compresores, ruedas desecantes, filtros de aire, etc)",
                                "Servicio",
                            ].map((item) => (
                                <li key={item} className="flex gap-3">
                                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0ea5e9]" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* ICONOS DERECHA */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-6">
                        <div className="space-y-6">
                            {/* RESIDENCIAL */}
                            <a href="https://wa.link/u8bx9j"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center gap-4 cursor-pointer">
                                <FaHouse size={25} className="text-[#2C4260] transition-transform group-hover:scale-110"/>
                                <div>
                                    <p className="text-base font-extrabold text-slate-800 group-hover:text-[#0b2f6e]">
                                        RESIDENCIAL
                                    </p>
                                    <p className="text-base text-slate-500">
                                        Hogar y confort
                                    </p>
                                </div>
                            </a>

                            {/* COMERCIAL */}
                            <a href="https://wa.link/hf5s0r"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center gap-4 cursor-pointer">
                                <FaBuilding size={25} className="text-[#2C4260] transition-transform group-hover:scale-110"/>
                                <div>
                                    <p className="text-base font-extrabold text-slate-800 group-hover:text-[#0b2f6e]">
                                        COMERCIAL
                                    </p>
                                    <p className="text-base text-slate-500">
                                        Negocios y tiendas
                                    </p>
                                </div>
                            </a>

                            {/* INDUSTRIAL */}
                            <a href="https://wa.link/jzqpfg"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center gap-4 cursor-pointer">
                                <MdFactory size={25} className="text-[#2C4260] transition-transform group-hover:scale-110"/>
                                <div>
                                    <p className="text-base font-extrabold text-slate-800 group-hover:text-[#0b2f6e]">
                                        INDUSTRIAL
                                    </p>
                                    <p className="text-base text-slate-500">
                                        Plantas y procesos
                                    </p>
                                </div>
                            </a>
                        </div>


                        {/* nota final opcional */}
                        <div className="mt-6 rounded-xl bg-slate-50 p-4 text-base text-slate-600">
                            Si quieres, aquí también puedo meterte el botón de WhatsApp con tu número.
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;
