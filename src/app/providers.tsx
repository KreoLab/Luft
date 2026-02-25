'use client';

import React from 'react';
import { CartProvider } from '@/context/cart';

export default function Providers({ children }: { children: React.ReactNode }) {
    return <CartProvider>{children}</CartProvider>;
}
