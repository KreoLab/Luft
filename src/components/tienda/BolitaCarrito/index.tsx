'use client';

import React from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { FaShoppingCart } from 'react-icons/fa';
import { useCart } from '@/context/cart';

function BolitaCarrito({ href = '/carrito', hideOnCartPage = true }: { href?: string; hideOnCartPage?: boolean }) {
    const router = useRouter();
    const pathname = usePathname();
    const isOnCart = pathname === href;
    const { count } = useCart();

    if (hideOnCartPage && isOnCart) return null;

    return (
        <button
            type="button"
            onClick={() => router.push(href)}
            aria-label="Ir al carrito"
            className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#1A2638] text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-[#2f4465]"
        >
            <FaShoppingCart size={22} />
            {/* Badge rojo con contador */}
            {count > 0 && (
                <span className="absolute -top-1 -right-1 min-w-5 rounded-full bg-red-600 px-1.5 text-center text-[11px] font-bold leading-5 text-white">
          {count > 99 ? '99+' : count}
        </span>
            )}
        </button>
    );
}

export default BolitaCarrito;
