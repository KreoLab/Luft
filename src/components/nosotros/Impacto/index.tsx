import React from "react";

function Impacto() {
    return (
        <section className="bg-[#FFFFFF]">
            <div
                className="mx-auto max-w-7xl xl:max-w-[90rem] 2xl:max-w-[96rem] px-4 sm:px-6 lg:px-24 py-12 sm:py-16 lg:py-24">
                <div className="grid gap-12 lg:gap-20 xl:gap-24 lg:grid-cols-2 lg:items-center">
                    {/* Texto */}
                    <div className="max-w-2xl lg:max-w-none lg:pr-10 xl:pr-16">
                        <p className="font-semibold text-2xl text-[#3A567E]">
                            Crecimiento
                        </p>

                        <h2 className="mt-3 text-6xl font-extrabold text-[#577DB2] leading-[1.08] sm:leading-[1.06]">
                            Nuestro Impacto en el Mercado
                        </h2>

                        <p className="mt-6 text-gray-700 sm:text-lg leading-relaxed max-w-3xl">
                            Desde nuestro inicio, hemos experimentado un crecimiento constante.
                            Nuestros clientes valoran la calidad de nuestros servicios y la
                            atención personalizada que ofrecemos.
                        </p>

                        {/* Stats */}
                        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-10 sm:gap-12">
                            <div>
                                <p className="text-4xl sm:text-5xl font-extrabold text-[#3A567E]">
                                    75%
                                </p>
                                <p className="mt-3 text-gray-700 max-w-sm">
                                    Clientes satisfechos que confían en nosotros.
                                </p>
                            </div>
                            <div>
                                <p className="text-4xl sm:text-5xl font-extrabold text-[#3A567E]">
                                    60%
                                </p>
                                <p className="mt-3 text-gray-700 max-w-sm">
                                    Crecimiento anual en nuestras ventas.
                                </p>
                            </div>
                        </div>

                        {/* CTAs */}
                        <div className="mt-6 gap-3">
                            <a href="" className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 bg-[#007BFF] text-white hover:opacity-90 transition mr-6">
                                Contáctanos
                            </a>
                            <a href="" className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 border border-[#037AC9]/20 bg-white text-[#007BFF] hover:bg-gray-50 transition">
                                Contáctanos
                            </a>
                        </div>
                    </div>

                    {/* Video / Imagen */}
                    <div className="rounded-2xl overflow-hidden bg-gray-700">
                        {/* Proporción amplia en desktop para que respire */}
                        <div className="aspect-[16/10] md:aspect-[5/4] lg:aspect-[4/3] xl:aspect-[16/9] relative flex items-center justify-center">
                            <button className="absolute inline-flex items-center justify-center rounded-xl bg-[#037AC9] text-white rounded-md hover:bg-[#3A567E] hover:text-white h-14 w-14 shadow" aria-label="Reproducir video">▶
                            </button>
                            {/* <Image src={...} className="absolute inset-0 h-full w-full object-cover" alt="" /> */}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Impacto;
