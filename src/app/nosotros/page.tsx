import Navbar from "@/components/navbar";
import Hero from "@/components/nosotros/Hero";
import Innovacion from "@/components/nosotros/Innovacion";
import Footer from "@/components/footer";


export default function Home() {
    return (
        <div>
            <Navbar />
                <Innovacion />
                <Hero />
            <Footer />
        </div>
    );
}
