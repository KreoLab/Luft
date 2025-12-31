import React from "react";
// import Image from "next/image";
// import Foto from "@/assets/tu-imagen.jpg";

function Layout() {
    return (
        <section className="bg-[#FFFFFF]">
            {/* Ajusté el ancho: más grande en xl y 2xl */}
            <div className="mx-auto max-w-7xl xl:max-w-[90rem] 2xl:max-w-[96rem]
                            px-4 sm:px-6 lg:px-8 py-8 sm:py-14 lg:py-20">
                {/* Encabezado */}
                <div className="text-center max-w-3xl mx-auto">
                    <p className="text-xl font-semibold tracking-wide text-[#2C4260]">Innovaciónes</p>
                    <h2 className="mt-2 font-extrabold tracking-tight text-[#577DB2] text-4xl sm:text-5xl lg:text-6xl">
                        Tecnología que Respira Contigo
                    </h2>
                    <p className="mt-4 text-[#333333] sm:text-lg">
                        Tecnología de aire que se adapta a cada entorno, sin importar su escala. Tecnología que Respira Contigo: Eficiencia y Bienestar.
                    </p>
                </div>

                {/* Grid */}
                <div className="mt-8 sm:mt-10 grid gap-5 sm:gap-8 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 items-stretch">
                    {/* Card 1 */}
                    <div className="h-full rounded-2xl bg-[#cedaec] p-5 sm:p-8 shadow-sm hover:shadow-md transition flex flex-col">
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#2C4260]">
                            Eficiencia que transforma
                        </h3>
                        <p className="mt-4 text-[#333333] flex-grow">
                            Reduce el consumo energético hasta en un 80% comparado con sistemas tradicionales.
                            Menos gasto, más sostenibilidad y una operación inteligente que cuida tu bolsillo
                            y el planeta.
                        </p>
                        {/* Botones */}
                        <div className="mt-6  gap-3">
                            <a href="https://api.whatsapp.com/send?phone=+5510172218&text=Me%20interesa%20su%20servicio,%20me%20podr%C3%ADa%20ayudar.%20%F0%9F%98%81" className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 bg-[#037AC9] text-white hover:opacity-90 transition">
                                Contáctanos
                            </a>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="h-full rounded-2xl bg-[#cedaec] p-5 sm:p-8 shadow-sm hover:shadow-md transition flex flex-col">
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#2C4260]">
                            Confort saludable y continuo
                        </h3>
                        <p className="mt-4 text-[#333333] flex-grow">
                            Ambientes frescos, ventilados y libres de partículas. Mejora la calidad del aire, favorece el bienestar y eleva el rendimiento de quienes habitan o trabajan en el espacio.
                        </p>
                        {/* Botones */}
                        <div className="mt-6 gap-3">
                            <a href="https://api.whatsapp.com/send?phone=+5510172218&text=Me%20interesa%20su%20servicio,%20me%20podr%C3%ADa%20ayudar.%20%F0%9F%98%81" className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 bg-[#037AC9] text-white hover:opacity-90 transition">
                                Contáctanos
                            </a>
                        </div>
                    </div>

                    {/* Card 3 */}

                    <div className="h-full rounded-2xl bg-[#cedaec] p-5 sm:p-8 shadow-sm hover:shadow-md transition flex flex-col">
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#2C4260]">
                            Soluciones prácticas y duraderas
                        </h3>
                        <p className="mt-4 text-[#333333] flex-grow">
                            Instalación rápida, mantenimiento sencillo y componentes resistentes. Diseñado para adaptarse sin complicaciones y funcionar con eficiencia durante años.
                        </p>
                        {/* Botones */}
                        <div className="mt-6 gap-3">
                            <a href="https://api.whatsapp.com/send?phone=+5510172218&text=Me%20interesa%20su%20servicio,%20me%20podr%C3%ADa%20ayudar.%20%F0%9F%98%81" className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 bg-[#037AC9] text-white hover:opacity-90 transition">
                                Contáctanos
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Layout;
