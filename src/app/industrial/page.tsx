import Navbar from "@/components/navbar";
import Hero from "@/components/industrial/Hero";
import TarjetasServicio from "@/components/industrial/TarjetasServicio";
import SplitIntro from "@/components/industrial/SplitIntro";
import PasosFuncionamiento from "@/components/industrial/PasosFuncionamiento";
import StatsResultados from "@/components/industrial/StatsResultados";
import GaleriaVisual from "@/components/industrial/GaleriaVisual";
import Contacto from "@/components/industrial/Contacto";
import Footer from "@/components/footer";

export default function Home() {
    return (
        <div>
            <Navbar />
                <Hero />
                <TarjetasServicio />
                <PasosFuncionamiento />
                <StatsResultados />
                <GaleriaVisual />
                <Contacto />
            <Footer />
        </div>
    );
}
