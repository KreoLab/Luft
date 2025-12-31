import Navbar from "@/components/navbar";
import Hero from "@/components/contacto/Hero";
import ContactoFacil from "@/components/contacto/ContactoFacil";
import ContactoSencillo from "@/components/contacto/ContactoSencillo";
import ContactoWhats from "@/components/contacto/ContactoWhats";
import Contacto from "@/components/contacto/Contacto";
import Testimonios from "@/components/contacto/Testimonios";
import Footer from "@/components/footer";

export default function Home() {
    return (
        <div>
            <Navbar />
            {/* <Hero /> */}
                <ContactoFacil />
            {/* <ContactoSencillo /> */}
            {/*  <ContactoWhats /> */}
                <Contacto />
            {/* <Testimonios /> */}
            <Footer />
        </div>
    );
}
