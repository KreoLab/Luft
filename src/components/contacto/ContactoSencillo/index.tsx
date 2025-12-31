import React from "react";

function ContactoSencillo() {
    return (
        <section className="bg-[#FFFFFF] py-16 px-6 lg:px-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Texto */}
                <div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#3A567E] leading-tight">
                        Conéctate fácilmente con nosotros a través de WhatsApp para cualquier consulta.
                    </h2>
                    <p className="mt-4 text-black">
                        Estamos aquí para ayudarte con todas tus necesidades. No dudes en contactarnos para obtener más información sobre nuestros servicios.
                    </p>

                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                            <h3 className="font-bold text-[#577DB2] text-lg">Comunicación Directa</h3>
                            <p className="text-gray-600">Recibe respuestas rápidas y efectivas a través de WhatsApp.</p>
                        </div>
                        <div>
                            <h3 className="font-bold text-[#577DB2] text-lg">Soporte Personalizado</h3>
                            <p className="text-gray-600">Atendemos tus consultas de manera personalizada y eficiente.</p>
                        </div>
                    </div>
                </div>

                {/* Imagen */}
                <div className="bg-gray-300 w-full h-80 rounded-lg flex items-center justify-center">
                    <span className="text-gray-600">Imagen aquí</span>
                </div>
            </div>
        </section>
    );
}

export default ContactoSencillo;
