'use client';
import React, { useMemo } from 'react';
import { useCart } from '@/context/cart';
import { SlActionUndo } from 'react-icons/sl';
import Image from 'next/image';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';

const mxn = (n: number) =>
    n.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });

// ===== CONFIG =====
const IVA_RATE = 0.08;

export default function CarritoPage() {
    const { items, setQty, remove, subtotal, MAX_QTY } = useCart();

    const iva = useMemo(() => subtotal * IVA_RATE, [subtotal]);
    const total = useMemo(() => subtotal + iva, [subtotal, iva]);

    return (
        <div>
            <Navbar />
            <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-6 sm:py-8 mt-24">
                {/* Header */}
                <header className="mb-6 sm:mb-8">
                    <div className="flex flex-col items-center justify-center gap-3 sm:grid sm:grid-cols-3 sm:items-center text-white w-full">
                        {/* Botón Izquierdo */}
                        <div className="flex justify-start">
                            <button
                                onClick={() => window.history.back()}
                                className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 bg-[#819EC5] hover:bg-[#9DB3D2] transition-all duration-200 text-sm sm:text-base font-semibold w-full sm:w-auto"
                            >
                                <SlActionUndo size={20} className="text-white" />
                                <span className="text-center">Seguir Comprando</span>
                            </button>
                        </div>

                        {/* Título Centrado */}
                        <div className="flex justify-center">
                            <h1 className="text-center text-4xl sm:text-3xl lg:text-4xl font-extrabold text-[#3A567E] leading-tight">
                                Mis Compras
                            </h1>
                        </div>

                        {/* Espaciador */}
                        <div className="hidden sm:block" />
                    </div>

                    <div className="mt-4 h-px w-full bg-zinc-200" />
                </header>

                {/* Grid */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    {/* Lista de items */}
                    <div className="lg:col-span-8 xl:col-span-9">
                        {items.length === 0 ? (
                            <div className="rounded-2xl border border-zinc-200 bg-white p-6 text-center shadow-sm">
                                <p className="text-lg sm:text-xl text-indigo-900 font-semibold">
                                    Carrito VACÍO
                                </p>
                                <p className="mt-1 text-zinc-600">
                                    Agrega productos para verlos aquí.
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {items.map((it) => (
                                    <div
                                        key={it.id}
                                        className="grid grid-cols-[88px_1fr_auto] items-center gap-4 rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm sm:grid-cols-[104px_1fr_auto]"
                                    >
                                        {/* Img */}
                                        <div className="relative h-20 w-24 sm:h-24 sm:w-28 overflow-hidden rounded-xl bg-zinc-50">
                                            {it.image ? (
                                                <Image
                                                    src={it.image}
                                                    alt={it.title}
                                                    fill
                                                    className="object-contain"
                                                />
                                            ) : (
                                                <div className="grid h-full w-full place-items-center text-xs text-zinc-400">
                                                    Sin imagen
                                                </div>
                                            )}
                                        </div>

                                        {/* Info */}
                                        <div className="min-w-0">
                                            <p className="truncate text-[15px] font-semibold text-indigo-900">
                                                {it.title}
                                            </p>
                                            <p className="mt-0.5 text-sm text-zinc-600">
                                                {mxn(it.price)}{' '}
                                                <span className="text-[11px]">PESOS</span>
                                            </p>

                                            {/* Qty controls */}
                                            <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-2 py-1">
                                                <button
                                                    onClick={() => setQty(it.id, it.qty - 1)}
                                                    className="h-7 w-7 rounded-full bg-zinc-100 text-zinc-800 hover:bg-zinc-200"
                                                    aria-label="Restar"
                                                >
                                                    −
                                                </button>

                                                <span className="min-w-6 text-center text-sm font-semibold">
                          {it.qty}
                        </span>

                                                <button
                                                    onClick={() => setQty(it.id, it.qty + 1)}
                                                    disabled={it.qty >= MAX_QTY}
                                                    className="h-7 w-7 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-40"
                                                    aria-label="Sumar"
                                                >
                                                    +
                                                </button>

                                                <span className="ml-2 text-xs text-zinc-500">
                          máx. {MAX_QTY}
                        </span>
                                            </div>
                                        </div>

                                        {/* Acciones */}
                                        <div className="flex flex-col items-end gap-2">
                                            <button
                                                onClick={() => remove(it.id)}
                                                className="text-sm font-semibold text-rose-700 hover:underline"
                                            >
                                                Eliminar
                                            </button>
                                            <div className="text-right text-[15px] font-bold text-indigo-900">
                                                {mxn(it.price * it.qty)}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Resumen */}
                    <aside className="lg:col-span-4 xl:col-span-3">
                        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
                            <dl className="space-y-2 text-indigo-900">
                                {/* Subtotal SOLO productos */}
                                <div className="flex items-baseline justify-between">
                                    <dt className="text-sm sm:text-base">Subtotal</dt>
                                    <dd className="text-base sm:text-lg font-semibold">
                                        {mxn(subtotal)}{' '}
                                        <span className="text-[11px] text-zinc-500">PESOS</span>
                                    </dd>
                                </div>

                                {/* IVA */}
                                <div className="flex items-baseline justify-between">
                                    <dt className="text-sm sm:text-base">
                                        {Math.round(IVA_RATE * 100)}% IVA
                                    </dt>
                                    <dd className="text-base sm:text-lg font-semibold">
                                        {mxn(iva)}{' '}
                                        <span className="text-[11px] text-zinc-500">PESOS</span>
                                    </dd>
                                </div>

                                {/* Total */}
                                <div className="mt-2 flex items-baseline justify-between border-t border-zinc-200 pt-2">
                                    <dt className="text-sm sm:text-base font-bold">Total</dt>
                                    <dd className="text-lg sm:text-xl font-extrabold">
                                        {mxn(total)}{' '}
                                        <span className="text-[11px] text-zinc-500">PESOS</span>
                                    </dd>
                                </div>
                            </dl>

                            <button className="mt-4 w-full rounded-2xl bg-[#062a38] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow hover:bg-[#041c24]">
                                Proceder al pago
                            </button>
                        </div>
                    </aside>
                </div>

                {/* Divider */}
                <div className="my-6 h-px w-full bg-zinc-200" />
            </section>

            <Footer />
        </div>
    );
}
