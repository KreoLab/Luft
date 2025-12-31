import React from "react";
import { HiMiniCheck } from "react-icons/hi2";

function ContactoWhats() {
    return (
        <section className="bg-[#FFFFFF] py-16 px-6 lg:px-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Texto (izquierda en desktop) */}
                <div className="order-2 lg:order-1">
                    <p className="text-2xl text-[#577DB2] font-semibold">Contacto</p>
                    <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-[#3A567E]">
                        Conéctate con nosotros fácilmente
                    </h2>
                    <p className="mt-4 md:text-lg xl:text-2xl text-gray-700">
                        Estamos aquí para ayudarte en lo que necesites. Contáctanos a través de WhatsApp y recibirás atención personalizada al instante.
                    </p>

                    <ul className="mt-6 text-lg md:text-lg xl:text-xl text-black">
                        <div className="flex flex-row ">
                            <HiMiniCheck size={25} className="mr-2"/>
                            <li>Atención al cliente rápida y efectiva</li>
                        </div>
                        <div className="flex flex-row">
                            <HiMiniCheck size={25} className="mr-2"/>
                            <li>Resolvemos tus dudas en tiempo real</li>
                        </div>
                        <div className="flex flex-row">
                            <HiMiniCheck size={25} className="mr-2"/>
                            <li>Comunicación directa sin formularios</li>
                        </div>
                    </ul>

                    <div className="mt-8 flex gap-4">
                        <button className="px-6 py-3 rounded-xl bg-[#037AC9] text-white">Enviar</button>
                        <button className="px-6 py-3 border border-[#202F46]/20 bg-white text-gray-900 hover:bg-gray-50 rounded-md">WhatsApp →</button>
                    </div>
                </div>

                {/* Imagen (derecha en desktop) */}
                <div className="order-1 lg:order-2 bg-gray-300 w-full h-72 rounded-lg flex items-center justify-center">
                    <span className="text-gray-600">Imagen aquí</span>
                </div>
            </div>
        </section>
    );
}

export default ContactoWhats;
