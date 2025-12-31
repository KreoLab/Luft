import React from "react";
import { FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { AiOutlineGlobal } from "react-icons/ai";


function Equipo() {
    return (
        <section className="bg-[#d5e0f0] py-16 px-6 lg:px-20">
            <div className="text-center mb-12">
                <p className="text-2xl text-[#3A567E] font-semibold">Equipo</p>
                <h2 className="mt-2 text-6xl font-extrabold text-[#577DB2]">Nuestro equipo</h2>
                <p className="mt-4 text-lg text-gray-700">
                    Conoce a las personas detrás de Luft
                </p>
            </div>

            {/* Grid de personas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {[
                    { nombre: "Juan Pérez", rol: "CEO Fundador", desc: "Lidera la visión y estrategia de Luft, impulsando la innovación y el crecimiento." },
                    { nombre: "María López", rol: "Directora de Marketing", desc: "Desarrolla campañas creativas que conectan con nuestros clientes y fortalecen la marca Luft." },
                    { nombre: "Carlos Ruiz", rol: "Desarrollador Web", desc: "Crea experiencias digitales fluidas y atractivas utilizando React y Next.js." },
                    { nombre: "Ana Torres", rol: "Diseñadora Gráfica", desc: "Diseña visuales impactantes que reflejan la esencia de nuestra marca y servicios." },
                    { nombre: "Luis Martínez", rol: "Gerente de Ventas", desc: "Conecta con nuestros clientes y asegura que sus necesidades sean atendidas con excelencia." },
                    { nombre: "Sofía Gómez", rol: "Asistente Administrativa", desc: "Apoya en la organización y gestión de las operaciones diarias de Luft." }
                ].map((persona, i) => (
                    <div key={i} className="bg-[#cedaec] rounded-lg p-6 text-center shadow">
                        <div className="bg-gray-300 h-24 w-24 mx-auto rounded-full flex items-center justify-center">
                            <span className="text-gray-500">Img</span>
                        </div>
                        <h3 className="mt-4 font-bold text-lg text-[#3A567E]">{persona.nombre}</h3>
                        <p className="text-sm text-[#577DB2]">{persona.rol}</p>
                        <p className="mt-2 text-gray-700">{persona.desc}</p>
                        <div className="mt-4 flex justify-center gap-4 text-gray-600">
                            <span> <FaLinkedin size={25} /> </span>
                            <span> <FaXTwitter size={25} /> </span>
                            <span> <AiOutlineGlobal size={25} /> </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Hiring */}
            <div className="mt-16 text-center">
                <h3 className="text-5xl font-extrabold text-[#577DB2]">¡Estamos contratando!</h3>
                <p className="mt-2 text-lg text-gray-700">Únete a nuestro equipo y crece con nosotros.</p>
                <button className="mt-4 px-6 py-3 border border-[#3A567E] rounded-md hover:bg-[#3A567E] hover:text-white">
                    Posiciones abiertas
                </button>
            </div>
        </section>
    );
}

export default Equipo;
