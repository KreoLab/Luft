"use client";

import { createContext } from "react";

export type CartItem = {
    id: string;
    title: string;
    price: number;
    qty: number;        // 1..5
};

export type CartState = {
    items: CartItem[];
    count: number;      // total de piezas
    subtotal: number;
};

export type CartActions = {
    addItem: (item: Omit<CartItem, "qty">, qty?: number) => void;
    removeItem: (id: string) => void;
    setQty: (id: string, qty: number) => void; // 0 elimina
    clear: () => void;
};

export type CartContextType = CartState & CartActions;

const CartContext = createContext<CartContextType | null>(null);
export default CartContext;
