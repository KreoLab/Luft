import type { Metadata } from 'next';
import './globals.css';

// Si ya tienes Geist configurado, deja tus imports tal cual:
import { Geist, Geist_Mono } from 'next/font/google';

import Providers from './providers';

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' });

export const metadata: Metadata = {
    title: 'Luft',
    description: 'Luft - Pagina Web',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="es" suppressHydrationWarning>
        <body
            suppressHydrationWarning
            className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
        <Providers>{children}</Providers>
        </body>
        </html>
    );
}
