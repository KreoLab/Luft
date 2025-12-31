'use client';
import React, { useEffect, useRef, useState } from "react";

type Testimonio = {
    source: string;
    quote: string;
    author: string;
    role: string;
};

const DATA: Testimonio[] = [
    {
        source: "Webflow",
        quote:
            "El servicio de Luft transformó nuestra manera de trabajar, facilitando la comunicación y aumentando nuestra productividad.",
        author: "Carlos Pérez",
        role: "Gerente, Empresa XYZ",
    },
    {
        source: "Webflow",
        quote:
            "Implementar Luft nos permitió responder más rápido a los clientes. El flujo por WhatsApp es comodísimo.",
        author: "María López",
        role: "Directora de Marketing, ACME",
    },
    {
        source: "Webflow",
        quote:
            "La atención es excelente y el equipo siempre está disponible. Reducimos tiempos y mejoramos la satisfacción.",
        author: "Jorge Ramírez",
        role: "COO, NovaTech",
    },
];

function Testimonios() {
    const [idx, setIdx] = useState<number>(0);
    const [hover, setHover] = useState<boolean>(false);

    const containerRef = useRef<HTMLDivElement | null>(null);
    const touchStartX = useRef<number>(0);

    const go = (to: number) => setIdx((prev) => (to + DATA.length) % DATA.length);
    const next = () => go(idx + 1);
    const prev = () => go(idx - 1);

    // Autoplay (pausa al hover)
    useEffect(() => {
        if (hover) return;
        const id = window.setInterval(next, 5000);
        return () => window.clearInterval(id);
    }, [idx, hover]); // rehacer intervalo cuando cambia

    // Teclado (tipado del evento)
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "ArrowRight") next();
            if (e.key === "ArrowLeft") prev();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [idx]); // depende de idx para usar el actualizado

    // Swipe móvil (tipado del evento Touch)
    const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
        touchStartX.current = e.changedTouches[0]?.clientX ?? 0;
    };
    const onTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
        const endX = e.changedTouches[0]?.clientX ?? 0;
        const delta = endX - touchStartX.current;
        if (Math.abs(delta) < 40) return; // umbral
        delta < 0 ? next() : prev();
    };

    return (
        <section
            className="bg-[#d5e0f0] py-16 md:py-20 px-6"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
        >
            <div
                className="max-w-5xl mx-auto relative text-center"
                ref={containerRef}
                onTouchStart={onTouchStart}
                onTouchEnd={onTouchEnd}
            >
                {/* Flecha izquierda */}
                <button
                    onClick={prev}
                    aria-label="Testimonio anterior"
                    className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black transition"
                >
                    ‹
                </button>

                {/* Carril */}
                <div className="overflow-hidden">
                    <div
                        className="whitespace-nowrap transition-transform duration-500"
                        style={{ transform: `translateX(-${idx * 100}%)` }}
                    >
                        {DATA.map((t, i) => (
                            <article
                                key={i}
                                className="inline-flex w-full flex-col items-center justify-center px-2"
                            >
                                <p className="text-gray-900 font-bold text-base sm:text-lg">
                                    {t.source}
                                </p>

                                <h2 className="mt-6 font-extrabold text-gray-900 leading-tight text-2xl sm:text-3xl lg:text-4xl">
                                    “{t.quote}”
                                </h2>

                                <div className="mt-6">
                                    <p className="font-semibold text-gray-900">{t.author}</p>
                                    <p className="text-gray-600">{t.role}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                {/* Flecha derecha */}
                <button
                    onClick={next}
                    aria-label="Siguiente testimonio"
                    className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black transition"
                >
                    ›
                </button>

                {/* Dots */}
                <div className="mt-8 flex items-center justify-center gap-2">
                    {DATA.map((_, i) => (
                        <button
                            key={i}
                            aria-label={`Ir al testimonio ${i + 1}`}
                            onClick={() => setIdx(i)}
                            className={`h-2.5 w-2.5 rounded-full transition ${
                                idx === i ? "bg-black" : "bg-black/30 hover:bg-black/60"
                            }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Testimonios;
