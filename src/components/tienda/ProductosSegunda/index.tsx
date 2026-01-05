'use client';

import React, { useMemo, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import PruebaImagen from '@/assets/ImagenPrueba.png';
import { useCart } from '@/context/cart'; // <-- NUEVO

/* =====================================================================================
 * TIPOS Y MODELOS DE DATOS
 * ===================================================================================== */
type TonValue = 1 | 1.5 | 2 | 3 | 4 | 5;

type Product = {
    id: string;                     // ID único del producto
    name: string;                   // Título mostrado en la tarjeta
    brand: string;                  // Marca
    model: string;                  // Modelo
    ton: TonValue;                  // Capacidad (TON)
    heating: boolean;               // True si tiene calefacción (aquí lo usamos para mostrar ❄️)
    inverter: boolean;              // Badge "Inverter"
    package: boolean;               // Badge "Paquete"
    price: number;                  // Precio online principal
    listPrice: number;              // Precio tachado (precio tienda)
    images: StaticImageData[];      // Arreglo de imágenes del slider
    shortDesc: string;              // Descripción corta (mini descripción en tarjeta)
    specs: string[];                // Chips de especificaciones
};

/* =====================================================================================
 * DATOS DE EJEMPLO (MOCK)
 * ===================================================================================== */
const TONES: TonValue[] = [1, 1.5, 2, 3, 4, 5];

function createProducts(): Product[] {
    const out: Product[] = [];
    for (let i = 1; i <= 20; i++) {
        const ton = TONES[(i - 1) % TONES.length];
        const price = 500;
        const listPrice = Math.round(price * 1.04 * 100) / 100;

        out.push({
            id: `p-${i}`,
            name: `Minisplit Línea Lux ${ton} TON, Solo Frío`,
            brand: 'B-AIR',
            model: `BAM${String(1800 + i)}CTX${['A', 'B', 'C'][(i - 1) % 3]}`,
            ton,
            heating: false,
            inverter: i % 3 === 0,
            package: i % 5 === 0,
            price,
            listPrice,
            images: [PruebaImagen, PruebaImagen, PruebaImagen],
            shortDesc:
                'Equipo compacto, silencioso y eficiente para mantener tu espacio confortable todo el año. Ideal para recámaras, estudios y oficinas pequeñas gracias a su bajo consumo energético y operación estable.',
            specs: ['Eficiencia 12.0', '220V', 'Wi-Fi'],
        });
    }
    return out;
}
const PRODUCTS = createProducts();

/* =====================================================================================
 * HELPER: formateo de dinero
 * ===================================================================================== */
const Money: React.FC<{ value: number; big?: boolean }> = ({ value, big }) => (
    <span className={big ? 'text-3xl font-extrabold tracking-tight' : 'font-semibold'}>
    ${value.toLocaleString('es-MX', { minimumFractionDigits: 2 })}
  </span>
);

/* =====================================================================================
 * FILTROS
 * ===================================================================================== */
type Filters = { ton: TonValue | null; inverter: boolean | null; pkg: boolean | null };
const initialFilters: Filters = { ton: null, inverter: null, pkg: null };

/* =====================================================================================
 * COMPONENTE PRINCIPAL: ProductosSegunda
 * ===================================================================================== */
export default function ProductosSegunda() {
    const [filters, setFilters] = useState<Filters>(initialFilters);
    const [open, setOpen] = useState<Product | null>(null);

    // ---- carrito (sin cambios visuales) ----
    const { addItem } = useCart();
    const addOne = (p: Product) => {
        // enviamos datos mínimos al carrito (imagen opcional)
        addItem({
            id: p.id,
            title: p.name,
            price: p.price,
            image: (p.images?.[0] as any)?.src, // StaticImageData -> src
        }, 1);
    };
    // ----------------------------------------

    const filtered = useMemo(
        () =>
            PRODUCTS.filter((p) => {
                if (filters.ton && p.ton !== filters.ton) return false;
                if (filters.inverter !== null && p.inverter !== filters.inverter) return false;
                if (filters.pkg !== null && p.package !== filters.pkg) return false;
                return true;
            }),
        [filters],
    );

    const setTon = (t: TonValue | null) => setFilters((f) => ({ ...f, ton: t }));
    const toggle = (k: 'inverter' | 'pkg', v: boolean) =>
        setFilters((f) => ({ ...f, [k]: f[k] === v ? null : v }));
    const clearAll = () => setFilters(initialFilters);

    return (
        <section className="bg-white text-[#0a0a0a] py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
                {/* === HERO / TÍTULO Y SUBTÍTULO ================================================= */}
                <header className="mb-8 sm:mb-10">
                    <h2 className="text-center text-4xl font-black text-[#202F46] sm:text-5xl">Elige tu equipo</h2>
                    <p className="mx-auto mt-3 max-w-3xl text-center text-zinc-600">
                        Filtra por capacidad y características. Todos los precios son de ejemplo.
                    </p>
                </header>

                {/* === FILTROS SUPERIORES ========================================================= */}
                <div className="mb-6 grid gap-4 md:grid-cols-2">
                    <div className="rounded-2xl border border-zinc-200 bg-zinc-50/60 p-4">
                        <p className="mb-2 text-sm font-semibold text-zinc-700">Filtrar por toneladas</p>
                        <div className="flex flex-wrap gap-2">
                            {TONES.map((t) => {
                                const active = filters.ton === t;
                                return (
                                    <button
                                        key={t}
                                        onClick={() => setTon(active ? null : t)}
                                        className={[
                                            'rounded-full px-4 py-1.5 text-sm ring-1 transition',
                                            active
                                                ? 'bg-sky-600 text-white ring-sky-600'
                                                : 'bg-white text-zinc-700 ring-zinc-300 hover:bg-zinc-100',
                                        ].join(' ')}
                                    >
                                        {t} TON
                                    </button>
                                );
                            })}
                            {filters.ton !== null && (
                                <button
                                    onClick={() => setTon(null)}
                                    className="rounded-full px-4 py-1.5 text-sm text-zinc-700 ring-1 ring-zinc-300 hover:bg-zinc-100"
                                >
                                    Limpiar
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="rounded-2xl border border-zinc-200 bg-zinc-50/60 p-4">
                        <p className="mb-2 text-sm font-semibold text-zinc-700">Filtrar por características</p>
                        <div className="flex flex-wrap gap-2">
                            <button
                                onClick={() => toggle('inverter', true)}
                                className={[
                                    'rounded-full px-4 py-1.5 text-sm ring-1 transition',
                                    filters.inverter === true
                                        ? 'bg-sky-600 text-white ring-sky-600'
                                        : 'bg-white text-zinc-700 ring-zinc-300 hover:bg-zinc-100',
                                ].join(' ')}
                            >
                                Inverter
                            </button>
                            <button
                                onClick={() => toggle('pkg', true)}
                                className={[
                                    'rounded-full px-4 py-1.5 text-sm ring-1 transition',
                                    filters.pkg === true
                                        ? 'bg-sky-600 text-white ring-sky-600'
                                        : 'bg-white text-zinc-700 ring-zinc-300 hover:bg-zinc-100',
                                ].join(' ')}
                            >
                                Paquetes
                            </button>

                            {(filters.inverter !== null || filters.pkg !== null) && (
                                <button
                                    onClick={clearAll}
                                    className="rounded-full px-4 py-1.5 text-sm text-zinc-700 ring-1 ring-zinc-300 hover:bg-zinc-100"
                                >
                                    Limpiar todo
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* === CONTADOR / LIMPIAR ======================================================== */}
                <div className="mb-4 text-sm text-zinc-600">
                    {filtered.length} resultados
                    {filtered.length !== PRODUCTS.length && (
                        <button
                            onClick={clearAll}
                            className="ml-3 rounded-md text-xs font-semibold text-sky-700 underline-offset-2 hover:underline"
                        >
                            Ver todos
                        </button>
                    )}
                </div>

                {/* === LISTA DE PRODUCTOS ======================================================== */}
                <div className="space-y-5">
                    {filtered.map((p) => (
                        <ProductRow key={p.id} p={p} onOpen={() => setOpen(p)} onAdd={() => addOne(p)} />
                    ))}
                </div>
            </div>

            {/* === MODAL DE DETALLE ============================================================ */}
            {open && (
                <ProductModal
                    product={open}
                    onClose={() => setOpen(null)}
                    onAdd={() => addOne(open)}
                />
            )}
        </section>
    );
}

/* =====================================================================================
 * TARJETA/FILA DE PRODUCTO (responsive)
 * ===================================================================================== */
const ProductRow: React.FC<{ p: Product; onOpen: () => void; onAdd: () => void }> = ({ p, onOpen, onAdd }) => {
    return (
        <article
            className="grid gap-4 overflow-hidden rounded-[22px] border border-zinc-200 bg-white p-3 shadow-sm ring-1 ring-black/5 transition hover:shadow-lg
                 md:grid-cols-[260px_1fr]
                 lg:grid-cols-[300px_1fr_320px]"
        >
            {/* -- IMAGEN */}
            <div className="rounded-2xl bg-zinc-50 p-3">
                <div className="relative w-full overflow-hidden rounded-xl aspect-[16/9] min-h-[140px] md:min-h-[160px] lg:min-h-[180px]">
                    <Image
                        src={p.images[0]}
                        alt={p.name}
                        fill
                        className="object-contain"
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 260px, 300px"
                        priority
                    />
                </div>
            </div>

            {/* -- INFORMACIÓN */}
            <div className="min-w-0 flex flex-col justify-between px-1 py-2">
                <div>
                    <h3 className="text-[17px] font-semibold leading-snug sm:text-[18px]">{p.name}</h3>

                    <p className="mt-1 text-[13px] text-zinc-600">
                        Marca <b>{p.brand}</b> · Modelo <b>{p.model}</b>
                    </p>

                    <div className="mt-2 flex flex-wrap gap-2 text-xs">
                        <span className="rounded-full bg-sky-50 px-2.5 py-1 font-medium text-sky-700 ring-1 ring-sky-200">
                          {p.ton} TON
                        </span>
                        {p.specs.map((s) => (
                            <span
                                key={s}
                                className="rounded-full bg-zinc-50 px-2.5 py-1 font-medium text-zinc-700 ring-1 ring-zinc-200"
                            >
                                {s}
                            </span>
                        ))}
                        {!p.heating && (
                            <span className="rounded-full bg-zinc-50 px-2.5 py-1 font-medium text-zinc-700 ring-1 ring-zinc-200">
                                ❄️ Frío
                            </span>
                        )}
                    </div>

                    <p
                        className="mt-3 text-sm text-zinc-700 sm:text-[15px]"
                        style={{
                            display: '-webkit-box',
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                        }}
                    >
                        {p.shortDesc}
                    </p>

                    {/* CTAs móvil (solo cambia el onClick) */}
                    <div className="mt-3 flex items-center gap-2 md:hidden">
                        <button
                            onClick={onAdd}
                            className="w-full rounded-full bg-sky-700 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-sky-800 active:scale-[0.99]"
                        >
                            AGREGAR AL CARRITO +
                        </button>
                        <button
                            onClick={onOpen}
                            aria-label="Ver detalles del producto"
                            className="rounded-full border border-zinc-300 bg-white px-4 py-3 text-sm font-semibold text-zinc-900 hover:bg-zinc-100 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                        >
                            <span className="inline-flex items-center gap-2">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                                    <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z" stroke="currentColor" strokeWidth="1.8" />
                                    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
                                </svg>
                                Ver
                            </span>
                        </button>
                    </div>
                </div>
            </div>

            {/* -- PANEL DE PRECIO */}
            <aside
                className="md:col-span-2
                   flex flex-col items-stretch justify-center gap-3 rounded-2xl bg-zinc-50 p-4
                   lg:col-span-1 lg:block"
            >
                <div className="text-center lg:text-right">
                    <p className="text-[13px] text-zinc-500">Precio en Tienda</p>
                    <p className="text-[13px] text-zinc-400 line-through">
                        {p.listPrice.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' })} PESOS + IVA
                    </p>

                    <div className="mt-2 inline-block rounded-xl bg-indigo-200/60 px-3 py-1 text-[12px] font-semibold text-indigo-900">
                        PRECIO ONLINE
                    </div>

                    <div className="mt-1 text-indigo-950">
                        <Money value={p.price} big /> <span className="text-sm font-semibold">PESOS</span>
                        <div className="text-[11px] text-zinc-500">+ IVA</div>
                    </div>

                    <p className="mt-2 text-[11px] text-zinc-500 lg:block">
                        costo de Instalación de <b>$1,455</b> pesos
                    </p>
                </div>

                {/* CTAs tablet/desktop (mismo estilo, solo onClick) */}
                <div className="mt-2 grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-1">
                    <button
                        onClick={onAdd}
                        className="hidden md:block rounded-2xl bg-[#062a38] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow hover:bg-[#041c24]"
                    >
                        AGREGAR AL CARRITO +
                    </button>

                    <button
                        onClick={onOpen}
                        aria-label="Ver detalles del producto"
                        className="hidden md:inline-flex items-center justify-center gap-2 rounded-2xl border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-zinc-900 hover:bg-zinc-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 lg:w-full"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                            <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z" stroke="currentColor" strokeWidth="1.8" />
                            <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
                        </svg>
                        Ver
                    </button>
                </div>
            </aside>
        </article>
    );
};

/* =====================================================================================
 * MODAL DE DETALLES DEL PRODUCTO
 * ===================================================================================== */
const ProductModal: React.FC<{ product: Product; onClose: () => void; onAdd: () => void }> = ({
                                                                                                  product,
                                                                                                  onClose,
                                                                                                  onAdd,
                                                                                              }) => {
    const [idx, setIdx] = useState(0);
    const prev = () => setIdx((i) => (i - 1 + product.images.length) % product.images.length);
    const next = () => setIdx((i) => (i + 1) % product.images.length);

    return (
        <div
            role="dialog"
            aria-modal
            className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4"
            onClick={onClose}
        >
            <div
                className="grid w-full max-w-6xl grid-cols-1 overflow-hidden rounded-[22px] bg-white sm:grid-cols-2"
                onClick={(e) => e.stopPropagation()}
            >
                {/* -- LADO IZQUIERDO: imagen/slider */}
                <div className="rounded-none bg-zinc-50 p-4 sm:rounded-l-[22px]">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                        <Image
                            src={product.images[idx]}
                            alt={`${product.name} ${idx + 1}`}
                            fill
                            className="object-contain"
                            sizes="(max-width: 640px) 100vw, 50vw"
                            priority
                        />
                    </div>

                    {product.images.length > 1 && (
                        <>
                            <button
                                onClick={prev}
                                className="absolute left-5 top-1/2 -translate-y-1/2 rounded-full bg-black/55 p-3 text-white hover:bg-black/70"
                                aria-label="Anterior"
                            >
                                ‹
                            </button>
                            <button
                                onClick={next}
                                className="absolute right-5 top-1/2 -translate-y-1/2 rounded-full bg-black/55 p-3 text-white hover:bg-black/70"
                                aria-label="Siguiente"
                            >
                                ›
                            </button>
                        </>
                    )}
                </div>

                {/* -- LADO DERECHO */}
                <div className="flex flex-col justify-between p-6">
                    <div>
                        <h3 className="text-2xl font-semibold">{product.name}</h3>
                        <p className="mt-1 text-sm text-zinc-600">
                            Marca <b>{product.brand}</b> · Modelo <b>{product.model}</b>
                        </p>

                        <div className="mt-3 flex flex-wrap gap-2 text-xs">
                            <span className="rounded-full bg-sky-50 px-2.5 py-1 font-medium text-sky-700 ring-1 ring-sky-200">
                                {product.ton} TON
                            </span>
                            {product.specs.map((s) => (
                                <span
                                    key={s}
                                    className="rounded-full bg-zinc-50 px-2.5 py-1 font-medium text-zinc-700 ring-1 ring-zinc-200"
                                >
                                    {s}
                                </span>
                            ))}
                        </div>

                        <p className="mt-4 text-sm leading-relaxed text-zinc-700">{product.shortDesc}</p>
                    </div>

                    <div className="mt-6 flex items-end justify-between">
                        <div>
                            <p className="text-xs uppercase tracking-wide text-zinc-500">Precio Online</p>
                            <div className="mt-1 text-3xl text-[#0a0a0a]">
                                <Money value={product.price} /> <span className="text-sm">MXN</span>
                            </div>
                            <p className="text-[11px] text-zinc-500">+ IVA</p>
                        </div>

                        <div className="flex gap-2">
                            <button
                                onClick={onAdd}
                                className="rounded-full bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-sky-800"
                            >
                                Agregar al carrito
                            </button>
                            <button
                                onClick={onClose}
                                className="rounded-full border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-800 hover:bg-zinc-100"
                            >
                                Cerrar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
