import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Scroll from "./Scroll";
import Footer from "../components/Footer";
const RootLayout = () => {
  return (
    <div>
      <>
        <Scroll />
        <Navbar />

        <main>
          <Outlet />
        </main>

        <Footer />
      </>
    </div>
  );
};

export default RootLayout;
