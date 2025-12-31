import Navbar from "@/components/navbar";
import Hero from "@/components/comercial/Hero";
import TarjetasServicio from "@/components/comercial/TarjetasServicio";
import PasosFuncionamiento from "@/components/comercial/PasosFuncionamiento";
import StatsResultados from "@/components/comercial/StatsResultados";
import Contacto from "@/components/comercial/Contacto";
import Footer from "@/components/footer";

export default function Home() {
    return (
        <div>
            <Navbar />
            <Hero />
            <TarjetasServicio />
            <PasosFuncionamiento />
            <StatsResultados />
            <Contacto />
            <Footer />
        </div>
    );
}
