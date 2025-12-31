import React from "react";

function Hero() {
    return (
        <section className="bg-[#FFFFFFs] py-16 text-center px-6 mt-16">
            <p className="text-4xl text-[#577DB2] font-semibold">Conexión</p>
            <h2 className="mt-2 text-5xl font-extrabold text-[#3A567E]">
                Tu consulta es importante para nosotros.
            </h2>
            <p className="mt-4 text-2xl text-black">
                ¿Tienes dudas o quieres saber más sobre lo que ofrecemos? <br />
                Escríbenos, será un placer ayudarte
            </p>
                {/* Botones */}
                <div className="mt-8 flex items-center justify-center gap-4">
                    <a href="" className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 bg-[#007BFF] text-white hover:opacity-90 transition">
                        WhatsApp
                    </a>
                    <a href="/nosotros" className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 border border-[#037AC9]/20 bg-white text-[#007BFF] hover:bg-gray-50 transition">
                        Llamada
                    </a>
                </div>
        </section>
    );
}

export default Hero;
