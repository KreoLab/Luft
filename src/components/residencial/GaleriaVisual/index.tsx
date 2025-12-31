import React from "react";

function GaleriaVisual() {
    return (
        <section className="bg-[#FFFFFF] px-6 py-16 sm:py-20">
            <div className="mx-auto max-w-7xl">
                <h2 className="text-center font-extrabold text-[#3A567E] text-3xl sm:text-4xl lg:text-5xl">Galería Visual</h2>
                <p className="mt-3 text-center text-[#333333]">
                    Descubre cómo nuestro Servicio 1 transforma tu experiencia.
                </p>

                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[1,2].map((i) => (
                        <div key={i} className="rounded-2xl overflow-hidden bg-black/15">
                            <div className="aspect-[4/3] md:aspect-[16/10]" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default GaleriaVisual;
