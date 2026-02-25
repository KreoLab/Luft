"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Logo from "@/assets/Luft-Logo.png";

export default function Navbar() {
    const [submenuOpen, setSubmenuOpen] = useState(false); // dropdown desktop
    const [mobileOpen, setMobileOpen] = useState(false); // panel móvil/tablet
    const submenuRef = useRef<HTMLLIElement | null>(null);

    // Cerrar dropdown al click fuera / ESC
    useEffect(() => {
        const onDown = (e: PointerEvent) => {
            if (submenuRef.current && !submenuRef.current.contains(e.target as Node)) {
                setSubmenuOpen(false);
            }
        };
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setSubmenuOpen(false);
                setMobileOpen(false);
            }
        };
        document.addEventListener("pointerdown", onDown);
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("pointerdown", onDown);
            document.removeEventListener("keydown", onKey);
        };
    }, []);

    // Cierra panel móvil si pasas a desktop
    useEffect(() => {
        const onResize = () => {
            if (window.innerWidth >= 1024) setMobileOpen(false);
        };
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    const item = "relative px-2 py-2 hover:opacity-90 focus:outline-none";
    const underline = "after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full";

    return (
        <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-r from-[#202F46] to-[#3A567E] backdrop-blur">
            {/* NAV */}
            <nav className="relative container mx-auto flex h-22 items-center px-4 md:px-6 lg:px-8">
                {/* Logo */}
                <div className="flex-shrink-0">
                    <Link href="/" className="flex items-center">
                        <Image
                            src={Logo}
                            alt="Luft Logo"
                            width={180}
                            height={40}
                            priority
                        />
                    </Link>
                </div>
                {/* Menú centrado (desktop) */}
                <ul className="hidden md:flex flex-1 justify-center items-center gap-8 xl:gap-12 md:text-xl font-medium text-[#CEDAEC]">
                    <li>
                        <Link href="/" className={`${item} ${underline}`}>
                            Inicio
                        </Link>
                    </li>
                    <li>
                        <Link href="/nosotros" className={`${item} ${underline}`}>
                            Nosotros
                        </Link>
                    </li>
                    {/* servicios (dropdown desktop) */}
                    <li className="relative" ref={submenuRef}>
                        <button
                            className={`flex items-center gap-2 ${item} ${underline}`}
                            onClick={() => setSubmenuOpen((v) => !v)}
                            aria-haspopup="menu"
                            aria-expanded={submenuOpen}
                            aria-controls="menu-servicios">
                            Servicios

                            <span className={`transition-transform duration-300 ${submenuOpen ? "rotate-180" : ""}`}> ▾ </span>

                        </button>

                        <div id="menu-servicios" role="menu"
                            className={`absolute left-1/2 mt-2 w-[280px] -translate-x-1/2 overflow-hidden rounded-xl border bg-white shadow-lg ring-1 ring-black/5 transition-all duration-200 origin-top
                            ${submenuOpen ? "opacity-100 translate-y-0 scale-100" : "pointer-events-none opacity-0 -translate-y-2 scale-95"}`}>
                            <div className="border-b bg-[#e6ecf5] px-4 py-3">
                                <p className="text-sm text-[#2C4260] font-semibold">Servicios</p>
                                <p className="text-xs text-slate-500">Servicios que manejamos</p>
                            </div>
                            <ul className="p-2">
                                <li>
                                    <Link href="/servicios" className="block rounded-lg px-3 py-2 text-sm text-[#2C4260] hover:bg-[#E6ECF5]" onClick={() => setSubmenuOpen(false)}>
                                        Servicios
                                        <span className="block text-xs text-slate-500">
                                            Nuestros servicios
                                        </span>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/residencial" className="block rounded-lg px-3 py-2 text-sm text-[#2C4260] hover:bg-[#E6ECF5]" onClick={() => setSubmenuOpen(false)}>
                                        Residencial
                                        <span className="block text-xs text-slate-500">
                                            Nuestros servicios para Residencial
                                        </span>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/comercial"
                                        className="block rounded-lg px-3 py-2 text-sm text-[#2C4260] hover:bg-[#E6ECF5]"
                                        onClick={() => setSubmenuOpen(false)}>
                                        Comercial
                                        <span className="block text-xs text-slate-500">
                                          Nuestros servicios para Comercial
                                        </span>
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/industrial"
                                        className="block rounded-lg px-3 py-2 text-sm text-[#2C4260] hover:bg-[#E6ECF5]"
                                        onClick={() => setSubmenuOpen(false)}>
                                        Industrial
                                        <span className="block text-xs text-slate-500">
                                          Nuestros servicios para Industrial
                                        </span>
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </li>

                    <li>
                        <Link href="/contacto" className={`${item} ${underline}`}>
                            Contacto
                        </Link>
                    </li>
                    <li>
                        <Link href="/tienda" className={`${item} ${underline}`}>
                            Tienda
                        </Link>
                    </li>
                </ul>
                {/* Botón hamburguesa (móvil/tablet) */}
                <button
                    className="text-[#2C4260] bg-white ml-auto inline-flex items-center justify-center font-semibold rounded-md px-3 py-2 md:hidden"
                    onClick={() => setMobileOpen((v) => !v)}
                    aria-label="Abrir menú"
                    aria-expanded={mobileOpen}>
                    {mobileOpen ? "✕" : "☰"}
                </button>
            </nav>

            {/* Panel móvil/tablet */}
            <div className={`md:hidden text-[#E6ECF5] w-full border-t overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${mobileOpen ? "max-h-[70vh] opacity-100" : "max-h-0 opacity-0"}`}>
                <ul className="container mx-auto px-4 md:px-6 py-3 space-y-1">
                    <li>
                        <Link href="/" className="block rounded-lg px-3 py-2 hover:bg-slate-50 text-lg font-medium" onClick={() => setMobileOpen(false)}>
                            Inicio
                        </Link>
                    </li>
                    <li>
                        <Link href="/nosotros" className="block rounded-lg px-3 py-2 hover:bg-slate-50 text-lg font-medium" onClick={() => setMobileOpen(false)}>
                            Nosotros
                        </Link>
                    </li>
                    {/* Acordeón servicios (móvil/tablet) */}
                    <details className="group rounded-lg">
                        <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-3 py-2 hover:bg-slate-50 text-lg font-medium">
                            <span>Servicios</span>
                            <span className="transition-transform duration-300 group-open:rotate-180"> ▾ </span>
                        </summary>
                        <div className="ml-2 mt-1 space-y-1 border-l pl-3">
                            <Link href="/servicios" className="block rounded-md px-3 py-2 text-[#E6ECF5] hover:bg-slate-50 text-base font-medium" onClick={() => setMobileOpen(false)}>
                                Servicios
                            </Link>
                            <Link href="/residencial" className="block rounded-md px-3 py-2 text-[#E6ECF5] hover:bg-slate-50 text-base font-medium" onClick={() => setMobileOpen(false)}>
                                Residencial
                            </Link>
                            <Link href="/comercial" className="block rounded-md px-3 py-2 text-[#E6ECF5] hover:bg-slate-50 text-base font-medium" onClick={() => setMobileOpen(false)}>
                                Comercial
                            </Link>
                            <Link href="/industrial" className="block rounded-md px-3 py-2 text-[#E6ECF5] hover:bg-slate-50 text-base font-medium" onClick={() => setMobileOpen(false)}>
                                Industrial
                            </Link>
                        </div>
                    </details>

                    <li>
                        <Link href="/contacto" className="block rounded-lg px-3 py-2 hover:bg-slate-50 text-lg font-medium" onClick={() => setMobileOpen(false)}>
                            Contacto
                        </Link>
                    </li>
                    <li>
                        <Link href="/tienda" className="block rounded-lg px-3 py-2 hover:bg-slate-50 text-lg font-medium" onClick={() => setMobileOpen(false)}>
                            Tienda
                        </Link>
                    </li>
                </ul>
            </div>
        </header>
    );
}
