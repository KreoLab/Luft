import Navbar from "@/components/navbar";
import TiendaDos from "@/components/tienda/ProductosSegunda"
import Footer from "@/components/footer";
import BolitaCarrito from "@/components/tienda/BolitaCarrito";


export default function Home() {
    return (
        <div>
            <Navbar />
            <TiendaDos />
            <BolitaCarrito />
            <Footer />
        </div>
    );
}
