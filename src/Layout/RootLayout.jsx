import { Outlet } from "react-router-dom";
import Navbar from "../components/Page/Navbar";
import Scroll from "./Scroll";
import Footer from "../components/Page/Footer";
import { CartProvider } from "../context-sava-data/CartContext"; // ពិនិត្យ path

const RootLayout = () => {
  return (
    <CartProvider>
      <Scroll />
      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />
    </CartProvider>
  );
};

export default RootLayout;
