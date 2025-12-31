import Navbar from "@/components/navbar";
import Hero from "@/components/inicio/Hero";
import Layout from "@/components/inicio/Layout";
import Beneficios from "@/components/inicio/Beneficios";
import Productos from "@/components/inicio/Productos";
import Contacto from "@/components/inicio/Contacto";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div>
        <Navbar />
            <Hero />
            <Layout />
            <Beneficios />
            <Productos />
            <Contacto />
        <Footer />
    </div>
  );
}
