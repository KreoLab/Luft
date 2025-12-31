import React from "react";
import { TbMichelinStarFilled } from "react-icons/tb";
import { MdVisibility } from "react-icons/md";
import { MdOutlineStar } from "react-icons/md";


function Innovacion() {
    return (
        <section className="bg-[#FFFFFF] py-16 px-6 lg:px-20 mt-14 xl:mt-20">
            {/* contenedor centrado y un poco más ancho */}
            <div className="mx-auto max-w-6xl">
                {/* encabezado centrado */}
                <div className="max-w-4xl mx-auto">
                    <p className="text-2xl text-[#3A567E] font-semibold">Innovaciónes</p>
                    <h2 className="mt-2 text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#577DB2]">
                        Inicios de <strong className="text-[#3A567E]">Luft®</strong>
                    </h2>
                    <p className="mt-4 sm:text-lg md:text-xl lg:text-2xl text-[#333333]">
                        En LUFT®, estamos celebrando con orgullo mas de una década de historia.
                        Nuestro compromiso es reducir los riesgos de nuestros clientes.
                    </p>
                    <p className="mt-4 sm:text-lg md:text-xl  lg:text-2xl text-[#333333]">
                        Ayudamos empresas e instituciones a optimizar su <a className="text-[#3A567E] font-bold italic"> productividad, </a> mejorar
                        la calidad de vida de su personal y reducir costos operativos mediante
                        soluciones inteligentes en AIRE ACONDICIONADO.
                    </p>
                    <p className="mt-4 sm:text-lg md:text-xl  lg:text-2xl text-[#333333]">
                        Representamos y distribuimos marcas líderes de la más alta tecnología: <br/>
                        • Daikin (Japón) <br/>
                        • Panasonic (Japón) <br/>
                        • Trane (Estados Unidos) <br/>
                        • Munters (Suecia: deshumidificadores y paneles evaporativos CELdek® y
                        GLASdek®) <br/>
                    </p>
                </div>
            </div>
        </section>
    );
}

export default Innovacion;
