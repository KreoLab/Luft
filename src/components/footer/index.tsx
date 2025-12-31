import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter, FaYoutube } from "react-icons/fa6";

import Logo from "@/assets/Luft-Logo.png";

function Footer() {
    return (
        <footer className="bg-gradient-to-r from-[#202F46] to-[#3A567E] text-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12">
                {/* Top */}
                <div
                    className="
            grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
            gap-10 md:gap-12
            lg:gap-y-12 lg:gap-x-28 xl:gap-x-36
          "
                >
                    {/* Columna izquierda: logo + info */}
                    <div>
                        {/* Logo */}
                        <div className="mb-6">
                            <Image
                                src={Logo}
                                alt="Luft"
                                width={160}
                                height={44}
                                className="h-auto w-auto"
                                priority
                            />
                        </div>

                        {/* Dirección */}
                        <div className="space-y-2">
                            <p className="font-semibold">Dirección:</p>
                            <p className="text-white">
                                Circuito San Juan No. 138 (entre Tasquillo y Matamoros) Col.
                                Granjas Banthí Sección Solares CP. 76804, San Juan del Río,
                                Querétaro. México.
                            </p>
                        </div>

                        {/* Contacto */}
                        <div className="mt-6 flex flex-col gap-1">
                            <p className="font-semibold mb-1">Contacto:</p>
                            <Link href="tel:+525510172218" className="underline hover:opacity-80 text-white">
                                +52 55-1017-2218
                            </Link>
                            {/*
                            <Link href="tel:+524272990214" className="underline hover:opacity-80 text-white">
                                +52 427-299-0214
                            </Link>
                            */}
                            <Link href="mailto:ventas@luft.com.mx" className="underline hover:opacity-80 text-white">
                                ventas@luft.com.mx
                            </Link>
                            <Link href="mailto:ventas1@luft.com.mx" className="underline hover:opacity-80 text-white">
                                ventas1@luft.com.mx
                            </Link>
                        </div>

                        {/* Redes */}
                        <div className="mt-6 flex items-center gap-4">
                            <Link href="#" aria-label="Facebook" className="hover:opacity-80">
                                <FaFacebook size={25} />
                            </Link>
                            <Link href="#" aria-label="Instagram" className="hover:opacity-80">
                                <FaInstagram size={25} />
                            </Link>
                            <Link href="#" aria-label="X" className="hover:opacity-80">
                                <FaXTwitter size={25} />
                            </Link>
                            <Link href="#" aria-label="LinkedIn" className="hover:opacity-80">
                                <FaLinkedin size={25} />
                            </Link>
                            <Link href="#" aria-label="YouTube" className="hover:opacity-80">
                                <FaYoutube size={25} />
                            </Link>
                        </div>
                    </div>

                    {/* Columna derecha: enlaces */}
                    <div className="md:col-span-1 lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-4 lg:mt-28 xl:mt-28 lg:pl-6 xl:pl-10">
                        <ul className="space-y-2">
                            <li><Link href="#" className="hover:opacity-80">Inicio</Link></li>
                            <li><Link href="#" className="hover:opacity-80">Nosotros</Link></li>
                            <li><Link href="#" className="hover:opacity-80">Residencial</Link></li>
                            <li><Link href="#" className="hover:opacity-80">Comercial</Link></li>
                            <li><Link href="#" className="hover:opacity-80">Industrial</Link></li>
                        </ul>
                        <ul className="space-y-2">
                            <li><Link href="#" className="hover:opacity-80">Contacto</Link></li>
                            <li><Link href="#" className="hover:opacity-80">Panel Evaporativo</Link></li>
                            <li><Link href="#" className="hover:opacity-80">Máquinas de Aire Lavado</Link></li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <hr className="my-10 border-white/20" />

                {/* Bottom bar */}
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <p className="text-sm text-white/90">
                        © 2015-2025 LUFT Relume. Todos los derechos reservados.
                    </p>

                    <nav className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm">
                        <Link href="#" className="hover:opacity-80">Política de Privacidad</Link>
                        <Link href="#" className="hover:opacity-80">Términos de Servicio</Link>
                    </nav>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
