'use client';

import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';

export type CartItem = {
    id: string;
    title: string;
    price: number;
    image?: string; // opcional para mini preview
    qty: number;    // 1..MAX_QTY
};

type CartState = {
    items: CartItem[];
};

type Action =
    | { type: 'LOAD'; payload: CartItem[] }
    | { type: 'ADD'; payload: Omit<CartItem, 'qty'>; qty?: number }
    | { type: 'SET_QTY'; payload: { id: string; qty: number } }
    | { type: 'REMOVE'; payload: { id: string } }
    | { type: 'CLEAR' };

const MAX_QTY = 5;
const STORAGE_KEY = 'sh-cart-v1';

function reducer(state: CartState, action: Action): CartState {
    switch (action.type) {
        case 'LOAD':
            return { items: action.payload };

        case 'ADD': {
            const qtyToAdd = Math.max(1, Math.min(MAX_QTY, action.qty ?? 1));
            const items = [...state.items];
            const idx = items.findIndex(i => i.id === action.payload.id);
            if (idx >= 0) {
                const nextQty = Math.min(MAX_QTY, items[idx].qty + qtyToAdd);
                items[idx] = { ...items[idx], qty: nextQty };
            } else {
                items.push({ ...action.payload, qty: qtyToAdd });
            }
            return { items };
        }

        case 'SET_QTY': {
            const { id, qty } = action.payload;
            const next = Math.max(0, Math.min(MAX_QTY, qty));
            const items = state.items
                .map(i => (i.id === id ? { ...i, qty: next } : i))
                .filter(i => i.qty > 0);
            return { items };
        }

        case 'REMOVE':
            return { items: state.items.filter(i => i.id !== action.payload.id) };

        case 'CLEAR':
            return { items: [] };

        default:
            return state;
    }
}

const CartCtx = createContext<{
    items: CartItem[];
    addItem: (item: Omit<CartItem, 'qty'>, qty?: number) => void;
    setQty: (id: string, qty: number) => void;
    remove: (id: string) => void;
    clear: () => void;
    count: number;     // suma de qty
    subtotal: number;  // suma de (price*qty)
    MAX_QTY: number;
} | null>(null);

export const CartProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
    const [state, dispatch] = useReducer(reducer, { items: [] });

    // Cargar de localStorage
    useEffect(() => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw) as CartItem[];
                dispatch({ type: 'LOAD', payload: parsed });
            }
        } catch {}
    }, []);

    // Guardar en localStorage
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
        } catch {}
    }, [state.items]);

    const count = useMemo(() => state.items.reduce((a, i) => a + i.qty, 0), [state.items]);
    const subtotal = useMemo(() => state.items.reduce((a, i) => a + i.price * i.qty, 0), [state.items]);

    const api = useMemo(
        () => ({
            items: state.items,
            addItem: (item: Omit<CartItem, 'qty'>, qty?: number) => dispatch({ type: 'ADD', payload: item, qty }),
            setQty: (id: string, qty: number) => dispatch({ type: 'SET_QTY', payload: { id, qty } }),
            remove: (id: string) => dispatch({ type: 'REMOVE', payload: { id } }),
            clear: () => dispatch({ type: 'CLEAR' }),
            count,
            subtotal,
            MAX_QTY,
        }),
        [state.items, count, subtotal]
    );

    return <CartCtx.Provider value={api}>{children}</CartCtx.Provider>;
};

export const useCart = () => {
    const ctx = useContext(CartCtx);
    if (!ctx) throw new Error('useCart must be used within <CartProvider>');
    return ctx;
};
