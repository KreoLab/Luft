'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';

import ImagenUno from '@/assets/4MXW1612E1000AA.jpg';
import ImagenDos from '@/assets/4MXW1618E1000AA.jpg';
import ImagenTres from '@/assets/4MXW1624E1000AA.jpg';
import ImagenCuatro from '@/assets/4MXW1636E1000AA.jpg';
import ImagenCinco from '@/assets/CS-YU12AKV-2.png';
import ImagenSeis from '@/assets/CS-YU18AKV-2.jpg';
import ImagenSiete from '@/assets/CS-YU24AKV-2.jpeg';

/* =====================================================================================
 * 1) TIPOS
 * ===================================================================================== */
type TonValue = 1 | 1.5 | 2 | 3;
type ProductType = 'solo_frio' | 'bomba_calor';

type WhatsAppConfig = {
    phone?: string;
    text?: string;
    link?: string;
};

type Product = {
    id: string;
    name: string;
    brand: string;
    model: string;
    ton: TonValue;
    type: ProductType;
    refrigerant?: string;
    price: number;
    images: StaticImageData[];
    desc: string;
    specs: string[];
    whatsapp?: WhatsAppConfig;
};

/* =====================================================================================
 * 2) CONFIG GLOBAL WHATSAPP (solo si NO usas wa.link)
 * ===================================================================================== */
const WHATSAPP_DEFAULT_PHONE = '5215512345678';

function normalizePhone(phone: string) {
    return phone.replace(/[^\d]/g, '');
}

function buildWhatsAppLink(phone: string, text: string) {
    const clean = normalizePhone(phone);
    return `https://wa.me/${clean}?text=${encodeURIComponent(text)}`;
}

/* =====================================================================================
 * 3) HELPERS UI
 * ===================================================================================== */
const TONES: TonValue[] = [1, 1.5, 2, 3];

function formatMXN(value: number) {
    return value.toLocaleString('es-MX', {
        style: 'currency',
        currency: 'MXN',
        maximumFractionDigits: 0,
    });
}

const Money: React.FC<{ value: number; big?: boolean }> = ({ value, big }) => (
    <span className={big ? 'text-3xl font-extrabold tracking-tight' : 'font-semibold'}>
    {formatMXN(value)}
  </span>
);

/* =====================================================================================
 * 4) MENSAJE AUTO (si NO mandas text fijo / link fijo)
 * ===================================================================================== */
function buildWhatsAppMessage(p: Product) {
    const tipo = p.type === 'solo_frio' ? 'Solo frío' : 'Bomba de calor';
    const refri = p.refrigerant ? `\n• Refrigerante: ${p.refrigerant}` : '';
    const specs = p.specs?.length ? `\n• Specs: ${p.specs.join(' | ')}` : '';

    return `Hola, me interesa este equipo:

• Producto: ${p.name}
• Marca: ${p.brand}
• Modelo: ${p.model}
• Capacidad: ${p.ton} TON
• Tipo: ${tipo}${refri}
• Precio: ${formatMXN(p.price)} (IVA incluido)${specs}

¿Me apoyas con disponibilidad y envío?`;
}

function getProductWhatsAppLink(p: Product) {
    const wa = p.whatsapp;
    if (wa?.link) return wa.link;

    const phone = wa?.phone ?? WHATSAPP_DEFAULT_PHONE;
    const text = wa?.text ?? buildWhatsAppMessage(p);
    return buildWhatsAppLink(phone, text);
}

/* =====================================================================================
 * 5) IMÁGENES POR PRODUCTO
 * ===================================================================================== */
const IMG_PANASONIC_1: StaticImageData[] = [ImagenCinco];
const IMG_PANASONIC_1_5: StaticImageData[] = [ImagenSeis];
const IMG_PANASONIC_2: StaticImageData[] = [ImagenSiete];

const IMG_TRANE_1: StaticImageData[] = [ImagenUno];
const IMG_TRANE_1_5: StaticImageData[] = [ImagenDos];
const IMG_TRANE_2: StaticImageData[] = [ImagenTres];
const IMG_TRANE_3: StaticImageData[] = [ImagenCuatro];

/* =====================================================================================
 * 6) DESCRIPCIONES POR PRODUCTO
 * ===================================================================================== */
// PANASONIC
const DESC_PANASONIC_1 = `Más confort, menos consumo y aire más limpio. Disfruta un nuevo nivel de confort con este sistema Mini Split Inverter, desarrollado para brindar mayor eficiencia, menor consumo eléctrico y un impacto ambiental reducido. Funciona mediante expansión directa (DX) con unidad interior y exterior, ofreciendo ENFRIAMIENTO rápido y estable.
Su refrigerante R32 de última generación no solo mejora el desempeño del equipo, sino que reduce significativamente las emisiones contaminantes gracias a su bajo GWP de 675, convirtiéndolo en una opción más responsable con el planeta.
La tecnología Inverter japonesa ajusta automáticamente la potencia del compresor, evitando picos de consumo y ayudando a ahorrar energía mes a mes, mientras que su modo silencioso garantiza confort sin ruidos molestos.
Incluye filtración avanzada con carbón activado, capaz de atrapar partículas PM 2.5, mejorando la calidad del aire interior. Una elección inteligente para hogares y espacios que valoran el ahorro, la salud y la sustentabilidad.`;

const DESC_PANASONIC_1_5 = DESC_PANASONIC_1;
const DESC_PANASONIC_2 = DESC_PANASONIC_1;

// TRANE
const DESC_TRANE_1 = `Disfruta confort total durante todo el año con este Sistema Mini Split Inverter Frío y Calor, diseñado para quienes buscan rendimiento confiable, control inteligente y una excelente relación valor–tecnología. Funciona mediante expansión directa (DX) con unidad interior y exterior, ofreciendo un desempeño estable tanto en verano como en invierno.
Utiliza refrigerante R410A, ampliamente probado en la industria del aire acondicionado, reconocido por su confiabilidad, disponibilidad de servicio técnico y facilidad de mantenimiento, lo que brinda tranquilidad a largo plazo.
Gracias a su tecnología Inverter, el equipo ajusta automáticamente su operación para optimizar el consumo de energía, mantener una temperatura constante y ofrecer un funcionamiento silencioso, ideal para recámaras, salas y espacios de trabajo.
Además, incorpora función de calefacción, permitiendo disfrutar de un ambiente cálido y confortable durante la temporada invernal sin necesidad de equipos adicionales.
Su conectividad Wi-Fi integrada permite controlar el sistema desde tu smartphone: enciende o apaga el equipo, ajusta la temperatura, programa horarios y gestiona el confort de tu espacio desde cualquier lugar.
Una solución práctica, inteligente y versátil, pensada para quienes valoran confort continuo, control total y tecnología confiable en el mercado mexicano.`;

const DESC_TRANE_1_5 = DESC_TRANE_1;
const DESC_TRANE_2 = DESC_TRANE_1;
const DESC_TRANE_3 = DESC_TRANE_1;

/* =====================================================================================
 * 7) WHATSAPP POR PRODUCTO (TUS LINKS)
 * ===================================================================================== */
const WHATSAPP_PANASONIC_1: WhatsAppConfig = { link: 'https://wa.link/iejjq6' };
const WHATSAPP_PANASONIC_1_5: WhatsAppConfig = { link: 'https://wa.link/8o02wr' };
const WHATSAPP_PANASONIC_2: WhatsAppConfig = { link: 'https://wa.link/03nsji' };

const WHATSAPP_TRANE_1: WhatsAppConfig = { link: 'https://wa.link/s9h8oa' };
const WHATSAPP_TRANE_1_5: WhatsAppConfig = { link: 'https://wa.link/iid71w' };
const WHATSAPP_TRANE_2: WhatsAppConfig = { link: 'https://wa.link/j5ruyy' };
const WHATSAPP_TRANE_3: WhatsAppConfig = { link: 'https://wa.link/6kd47a' };

/* =====================================================================================
 * 8) PRODUCTOS
 * ===================================================================================== */
const PRODUCT_PANASONIC_1: Product = {
    id: 'panasonic-1-sf',
    name: 'Mini split, 1 TON, Solo frío',
    brand: 'PANASONIC',
    model: 'CS-YU12AKV-2',
    ton: 1,
    type: 'solo_frio',
    refrigerant: 'R32',
    price: 9250,
    images: IMG_PANASONIC_1,
    desc: DESC_PANASONIC_1,
    specs: ['Eficiencia 20 SEER', '220 V', 'Solo frío'],
    whatsapp: WHATSAPP_PANASONIC_1,
};

const PRODUCT_PANASONIC_1_5: Product = {
    id: 'panasonic-1_5-sf',
    name: 'Mini split, 1.5 TON, Solo frío',
    brand: 'PANASONIC',
    model: 'CS-YU18AKV-2',
    ton: 1.5,
    type: 'solo_frio',
    refrigerant: 'R32',
    price: 12799,
    images: IMG_PANASONIC_1_5,
    desc: DESC_PANASONIC_1_5,
    specs: ['Eficiencia 20 SEER', '220 V', 'Solo frío'],
    whatsapp: WHATSAPP_PANASONIC_1_5,
};

const PRODUCT_PANASONIC_2: Product = {
    id: 'panasonic-2-sf',
    name: 'Mini split, 2 TON, Solo frío',
    brand: 'PANASONIC',
    model: 'CS-YU24AKV-2',
    ton: 2,
    type: 'solo_frio',
    refrigerant: 'R32',
    price: 15998,
    images: IMG_PANASONIC_2,
    desc: DESC_PANASONIC_2,
    specs: ['Eficiencia 21 SEER', '220 V', 'Solo frío'],
    whatsapp: WHATSAPP_PANASONIC_2,
};

const PRODUCT_TRANE_1: Product = {
    id: 'trane-1-bc',
    name: 'Mini split, 1 TON, Bomba de calor, R410A',
    brand: 'TRANE',
    model: '4MXW1612E1000AA - 4TXK1612E1P00AA',
    ton: 1,
    type: 'bomba_calor',
    refrigerant: 'R410A',
    price: 9992,
    images: IMG_TRANE_1,
    desc: DESC_TRANE_1,
    specs: ['Eficiencia 16 SEER', '220 V', 'Bomba de calor', 'Wi-Fi'],
    whatsapp: WHATSAPP_TRANE_1,
};

const PRODUCT_TRANE_1_5: Product = {
    id: 'trane-1_5-bc',
    name: 'Mini split, 1.5 TON, Bomba de calor, R410A',
    brand: 'TRANE',
    model: '4MXW1618E1000AA - 4TXK1618E1P00AA',
    ton: 1.5,
    type: 'bomba_calor',
    refrigerant: 'R410A',
    price: 13249,
    images: IMG_TRANE_1_5,
    desc: DESC_TRANE_1_5,
    specs: ['Eficiencia 16 SEER', '220 V', 'Bomba de calor', 'Wi-Fi'],
    whatsapp: WHATSAPP_TRANE_1_5,
};

const PRODUCT_TRANE_2: Product = {
    id: 'trane-2-bc',
    name: 'Mini split, 2 TON, Bomba de calor, R410A',
    brand: 'TRANE',
    model: '4MXW1624E1000AA - 4TXK1624E1P00AA',
    ton: 2,
    type: 'bomba_calor',
    refrigerant: 'R410A',
    price: 16786,
    images: IMG_TRANE_2,
    desc: DESC_TRANE_2,
    specs: ['Eficiencia 16 SEER', '220 V', 'Bomba de calor', 'Wi-Fi'],
    whatsapp: WHATSAPP_TRANE_2,
};

const PRODUCT_TRANE_3: Product = {
    id: 'trane-3-bc',
    name: 'Mini split, 3 TON, Bomba de calor, R410A',
    brand: 'TRANE',
    model: '4MXW1636E1000AA - 4TXK1636E1P00AA',
    ton: 3,
    type: 'bomba_calor',
    refrigerant: 'R410A',
    price: 28712,
    images: IMG_TRANE_3,
    desc: DESC_TRANE_3,
    specs: ['Eficiencia 16 SEER', '220 V', 'Bomba de calor', 'Wi-Fi'],
    whatsapp: WHATSAPP_TRANE_3,
};

const PRODUCTS: Product[] = [
    PRODUCT_PANASONIC_1,
    PRODUCT_PANASONIC_1_5,
    PRODUCT_PANASONIC_2,
    PRODUCT_TRANE_1,
    PRODUCT_TRANE_1_5,
    PRODUCT_TRANE_2,
    PRODUCT_TRANE_3,
];

/* =====================================================================================
 * 9) FILTROS
 * ===================================================================================== */
type Filters = { ton: TonValue | null; type: ProductType | null };
const initialFilters: Filters = { ton: null, type: null };

/* =====================================================================================
 * 10) COMPONENTE PRINCIPAL
 * ===================================================================================== */
export default function ProductosSegunda() {
    const [filters, setFilters] = useState<Filters>(initialFilters);
    const [open, setOpen] = useState<Product | null>(null);

    const filtered = useMemo(() => {
        return PRODUCTS.filter((p) => {
            if (filters.ton !== null && p.ton !== filters.ton) return false;
            if (filters.type !== null && p.type !== filters.type) return false;
            return true;
        });
    }, [filters]);

    const setTon = (t: TonValue | null) => setFilters((f) => ({ ...f, ton: t }));
    const setType = (t: ProductType | null) => setFilters((f) => ({ ...f, type: t }));
    const clearAll = () => setFilters(initialFilters);

    return (
        <section className="bg-white text-[#0a0a0a] py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
                <header className="mb-8 sm:mb-10">
                    <h2 className="text-center text-4xl font-black text-[#202F46] sm:text-5xl">
                        ELIGE TU EQUIPO DE ALTA EFICIENCIA
                    </h2>
                    <p className="mx-auto mt-3 max-w-3xl text-center text-zinc-600">
                        MINI SPLIT Inverter de última generación.
                    </p>
                    <p className="mx-auto mt-2 max-w-3xl text-center text-[13px] text-zinc-500">
                        Precios incluyen IVA. No incluye envío.
                    </p>
                </header>

                {/* FILTROS */}
                <div className="mb-6 grid gap-4 md:grid-cols-2">
                    <div className="rounded-2xl border border-zinc-200 bg-zinc-50/60 p-4">
                        <p className="mb-2 text-sm font-semibold text-zinc-700">
                            Seleccionar las toneladas de refrigeración.
                        </p>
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
                        <p className="mb-2 text-sm font-semibold text-zinc-700">Seleccionar tipo</p>
                        <div className="flex flex-wrap gap-2">
                            <button
                                onClick={() => setType(filters.type === 'solo_frio' ? null : 'solo_frio')}
                                className={[
                                    'rounded-full px-4 py-1.5 text-sm ring-1 transition',
                                    filters.type === 'solo_frio'
                                        ? 'bg-sky-600 text-white ring-sky-600'
                                        : 'bg-white text-zinc-700 ring-zinc-300 hover:bg-zinc-100',
                                ].join(' ')}
                            >
                                Solo frío
                            </button>

                            <button
                                onClick={() => setType(filters.type === 'bomba_calor' ? null : 'bomba_calor')}
                                className={[
                                    'rounded-full px-4 py-1.5 text-sm ring-1 transition',
                                    filters.type === 'bomba_calor'
                                        ? 'bg-sky-600 text-white ring-sky-600'
                                        : 'bg-white text-zinc-700 ring-zinc-300 hover:bg-zinc-100',
                                ].join(' ')}
                            >
                                Bomba de calor
                            </button>

                            {(filters.type !== null || filters.ton !== null) && (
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

                {/* CONTADOR */}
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

                {/* LISTA */}
                <div className="space-y-5">
                    {filtered.map((p) => (
                        <ProductRow key={p.id} p={p} onOpen={() => setOpen(p)} />
                    ))}
                </div>
            </div>

            {/* MODAL */}
            {open && <ProductModal product={open} onClose={() => setOpen(null)} />}
        </section>
    );
}

/* =====================================================================================
 * 11) ROW
 * ===================================================================================== */
const ProductRow: React.FC<{ p: Product; onOpen: () => void }> = ({ p, onOpen }) => {
    const typeLabel = p.type === 'solo_frio' ? '❄️ Solo frío' : '🔥 Bomba de calor';
    const waLink = getProductWhatsAppLink(p);

    return (
        <article
            className="grid gap-4 overflow-hidden rounded-[22px] border border-zinc-200 bg-white p-3 shadow-sm ring-1 ring-black/5 transition hover:shadow-lg
      md:grid-cols-[260px_1fr]
      lg:grid-cols-[300px_1fr_320px]"
        >
            {/* IMAGEN */}
            <div className="rounded-2xl bg-zinc-50 p-2">
                <div className="relative w-full overflow-hidden rounded-xl bg-white min-h-[170px] md:min-h-[200px] lg:min-h-[220px]">
                    <Image
                        src={p.images[0]}
                        alt={p.name}
                        fill
                        className="object-contain object-center"
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 260px, 300px"
                        priority
                    />
                </div>
            </div>

            {/* INFO */}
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

                        <span className="rounded-full bg-zinc-50 px-2.5 py-1 font-medium text-zinc-700 ring-1 ring-zinc-200">
              {typeLabel}
            </span>

                        {p.refrigerant && (
                            <span className="rounded-full bg-zinc-50 px-2.5 py-1 font-medium text-zinc-700 ring-1 ring-zinc-200">
                {p.refrigerant}
              </span>
                        )}
                    </div>

                    {/* DESC */}
                    <p
                        className="mt-3 text-sm text-zinc-700 sm:text-[15px]"
                        style={{
                            display: '-webkit-box',
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                        }}
                    >
                        {p.desc?.trim() ? p.desc : 'Descripción pendiente.'}
                    </p>

                    {/* CTAs móvil */}
                    <div className="mt-3 flex items-center gap-2 md:hidden">
                        <a
                            href={waLink}
                            target="_blank"
                            rel="noreferrer"
                            className="w-full rounded-full bg-green-600 px-5 py-3 text-center text-sm font-semibold text-white shadow hover:bg-green-700 active:scale-[0.99]"
                        >
                            PEDIR POR WHATSAPP
                        </a>

                        <button
                            onClick={onOpen}
                            aria-label="Ver detalles del producto"
                            className="rounded-full border border-zinc-300 bg-white px-4 py-3 text-sm font-semibold text-zinc-900 hover:bg-zinc-100 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                        >
              <span className="inline-flex items-center gap-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                      d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                  />
                  <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
                </svg>
                Ver
              </span>
                        </button>
                    </div>
                </div>
            </div>

            {/* PRECIO */}
            <aside className="md:col-span-2 flex flex-col items-stretch justify-center gap-3 rounded-2xl bg-zinc-50 p-4 lg:col-span-1 lg:block">
                <div className="text-center lg:text-right">
                    <p className="text-[13px] text-zinc-500">Precio (incluye IVA)</p>

                    <div className="mt-2 inline-block rounded-xl bg-indigo-200/60 px-3 py-1 text-[12px] font-semibold text-indigo-900">
                        DISPONIBLE
                    </div>

                    <div className="mt-1 text-indigo-950">
                        <Money value={p.price} big /> <span className="text-sm font-semibold">MXN</span>
                    </div>
                </div>

                {/* CTAs tablet/desktop */}
                <div className="mt-2 grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-1">
                    <a
                        href={waLink}
                        target="_blank"
                        rel="noreferrer"
                        className="hidden md:block rounded-2xl bg-green-600 px-6 py-3 text-center text-sm font-bold uppercase tracking-wide text-white shadow hover:bg-green-700"
                    >
                        PEDIR POR WHATSAPP
                    </a>

                    <button
                        onClick={onOpen}
                        aria-label="Ver detalles del producto"
                        className="hidden md:inline-flex items-center justify-center gap-2 rounded-2xl border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-zinc-900 hover:bg-zinc-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 lg:w-full"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                            <path
                                d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z"
                                stroke="currentColor"
                                strokeWidth="1.8"
                            />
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
 * 12) MODAL (RESPONSIVO BIEN EN MOBILE/TABLET)
 * ===================================================================================== */
const ProductModal: React.FC<{ product: Product; onClose: () => void }> = ({ product, onClose }) => {
    const [idx, setIdx] = useState(0);

    useEffect(() => setIdx(0), [product.id]);

    const prev = useCallback(() => {
        setIdx((i) => (i - 1 + product.images.length) % product.images.length);
    }, [product.images.length]);

    const next = useCallback(() => {
        setIdx((i) => (i + 1) % product.images.length);
    }, [product.images.length]);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowLeft') prev();
            if (e.key === 'ArrowRight') next();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [onClose, prev, next]);

    const typeLabel = product.type === 'solo_frio' ? 'Solo frío' : 'Bomba de calor';
    const waLink = getProductWhatsAppLink(product);

    return (
        <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-3 sm:p-4"
            onClick={onClose}
        >
            {/* Contenedor modal: en mobile permite scroll para que no se rompa */}
            <div
                className="w-full max-w-6xl overflow-y-auto sm:overflow-hidden rounded-[22px] bg-white max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="grid grid-cols-1 sm:grid-cols-2">
                    {/* IMAGEN: bien en mobile/tablet */}
                    <div className="bg-zinc-50 p-3 sm:p-4 sm:rounded-l-[22px]">
                        <div className="relative w-full overflow-hidden rounded-xl bg-white">
                            {/* Mobile: aspecto fijo para evitar espacios raros. Desktop: alto completo */}
                            <div className="relative w-full aspect-[16/10] sm:aspect-auto sm:h-[520px]">
                                <Image
                                    src={product.images[idx]}
                                    alt={`${product.name} ${idx + 1}`}
                                    fill
                                    className="object-contain object-center"
                                    sizes="(max-width: 640px) 100vw, 50vw"
                                    priority
                                />
                            </div>
                        </div>

                        {product.images.length > 1 && (
                            <>
                                <button
                                    onClick={prev}
                                    className="absolute left-6 top-1/2 -translate-y-1/2 rounded-full bg-black/55 p-3 text-white hover:bg-black/70"
                                    aria-label="Anterior"
                                >
                                    ‹
                                </button>
                                <button
                                    onClick={next}
                                    className="absolute right-6 top-1/2 -translate-y-1/2 rounded-full bg-black/55 p-3 text-white hover:bg-black/70"
                                    aria-label="Siguiente"
                                >
                                    ›
                                </button>
                            </>
                        )}
                    </div>

                    {/* INFO */}
                    <div className="flex flex-col justify-between p-5 sm:p-6">
                        <div>
                            <h3 className="text-2xl font-semibold">{product.name}</h3>
                            <p className="mt-1 text-sm text-zinc-600">
                                Marca <b>{product.brand}</b> · Modelo <b>{product.model}</b>
                            </p>

                            <div className="mt-3 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-sky-50 px-2.5 py-1 font-medium text-sky-700 ring-1 ring-sky-200">
                  {product.ton} TON
                </span>
                                <span className="rounded-full bg-zinc-50 px-2.5 py-1 font-medium text-zinc-700 ring-1 ring-zinc-200">
                  {typeLabel}
                </span>
                                {product.refrigerant && (
                                    <span className="rounded-full bg-zinc-50 px-2.5 py-1 font-medium text-zinc-700 ring-1 ring-zinc-200">
                    {product.refrigerant}
                  </span>
                                )}
                                {product.specs.map((s) => (
                                    <span
                                        key={s}
                                        className="rounded-full bg-zinc-50 px-2.5 py-1 font-medium text-zinc-700 ring-1 ring-zinc-200"
                                    >
                    {s}
                  </span>
                                ))}
                            </div>

                            <p className="mt-4 text-sm leading-relaxed text-zinc-700">
                                {product.desc?.trim() ? product.desc : 'Descripción pendiente.'}
                            </p>
                        </div>

                        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <p className="text-xs uppercase tracking-wide text-zinc-500">Precio (incluye IVA)</p>
                                <div className="mt-1 text-3xl text-[#0a0a0a]">
                                    <Money value={product.price} /> <span className="text-sm">MXN</span>
                                </div>
                                <p className="text-[11px] text-zinc-500">No incluye envío</p>
                            </div>

                            <div className="flex gap-2">
                                <a
                                    href={waLink}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="rounded-full bg-[#2f4465] px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-[#23344c]"
                                >
                                    Pedir por WhatsApp
                                </a>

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
        </div>
    );
};