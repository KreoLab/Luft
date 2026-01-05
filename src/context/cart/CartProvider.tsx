"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import CartContext, { CartItem, CartContextType } from "./CartContext";

const STORAGE_KEY = "cart:v1";

function load(): CartItem[] {
    if (typeof window === "undefined") return [];
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
        return [];
    }
}

function save(items: CartItem[]) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {}
}

export default function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);

    // inicializar desde localStorage
    useEffect(() => setItems(load()), []);
    // persistir
    useEffect(() => save(items), [items]);

    const addItem = useCallback((it: Omit<CartItem, "qty">, qty = 1) => {
        setItems(prev => {
            const i = prev.findIndex(p => p.id === it.id);
            if (i >= 0) {
                const next = [...prev];
                next[i] = { ...next[i], qty: Math.min(5, next[i].qty + qty) };
                return next;
            }
            return [...prev, { ...it, qty: Math.min(5, qty) }];
        });
    }, []);

    const removeItem = useCallback((id: string) => {
        setItems(prev => prev.filter(p => p.id !== id));
    }, []);

    const setQty = useCallback((id: string, qty: number) => {
        setItems(prev => {
            if (qty <= 0) return prev.filter(p => p.id !== id);
            const next = prev.map(p => (p.id === id ? { ...p, qty: Math.max(1, Math.min(5, qty)) } : p));
            return next;
        });
    }, []);

    const clear = useCallback(() => setItems([]), []);

    const subtotal = useMemo(() => items.reduce((a, b) => a + b.price * b.qty, 0), [items]);
    const count = useMemo(() => items.reduce((a, b) => a + b.qty, 0), [items]);

    const value: CartContextType = {
        items,
        count,
        subtotal,
        addItem,
        removeItem,
        setQty,
        clear,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
