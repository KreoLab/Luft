import Navbar from "@/components/navbar";
import Hero from "@/components/residencial/Hero";
import TarjetasServicio from "@/components/residencial/TarjetasServicio";
import PasosFuncionamiento from "@/components/residencial/PasosFuncionamiento";
import StatsResultados from "@/components/residencial/StatsResultados";
import Contacto from "@/components/residencial/Contacto";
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
