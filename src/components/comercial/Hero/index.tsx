import React from "react";

function Hero () {
    return (
        <section className="bg-[#FFFFFF]  px-6 mt-28 ">
            <div className="mx-auto max-w-7xl">
                <p className="text-3xl font-semibold text-[#577DB2]">ENTREGA RESULTADOS.</p>

                <h1 className="mt-4 font-extrabold text-[#3A567E] text-2xl sm:text-3xl lg:text-5xl leading-[1.05] tracking-tight">
                    HAZ QUE TU HUESPED, CONSUMIDOR, CLIENTE, <br className="hidden sm:block" /> permanezcan más
                    tiempo y regresen pronto.
                </h1>

                <p className="mt-6 max-w-5xl text-base sm:text-lg text-[#333333]">
                    Con el cambio climático y la demanda de confort, entendemos que cada espacio
                    COMERCIAL tiene necesidades únicas y específicas. Ofrecemos a nuestros
                    clientes, analizar la mejor solución de ingeniería para cada operación de negocio,
                    así como los recursos energéticos e hidráulicos disponibles.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                    <a href="https://api.whatsapp.com/send?phone=+5510172218&text=Me%20interesan%20los%20servicios%20de%20Respira%20innovaci%C3%B3n.%20Vive%20eficiencia.%20Entrega%20resultados." className="px-6 py-3 bg-[#0A74FF] text-white rounded-md hover:opacity-90">
                        Contáctanos
                    </a>
                    <a href="https://api.whatsapp.com/send?phone=+5510172218&text=Me%20interesan%20los%20servicios%20de%20Respira%20innovaci%C3%B3n.%20Vive%20eficiencia.%20Entrega%20resultados." className="px-6 py-3 rounded-md border border-black/20 bg-white hover:bg-black/5">
                        Contáctanos
                    </a>
                </div>
            </div>
        </section>
    );
}

export default Hero;
