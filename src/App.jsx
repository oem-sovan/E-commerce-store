import {
  createBrowserRouter,
  RouterProvider,
  createRoutesFromElements,
  Route,
} from "react-router-dom";

import "./App.css";
import RootLayout from "./Layout/RootLayout";
import Home from "./page/Home";
import Shop from "./page/Shop";
import About from "./page/About";
import Contact from "./page/Contact";
import Faq from "./page/Faq";
import ProductDetail from "./page/ProductDetails.jsx";
import Cart from "./page/Cart.jsx";
import Save from "./page/Wishlist.jsx";
import Checkout from "./page/Checkout";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<RootLayout />}>
      <Route index element={<Home />} />
      <Route path="shop" element={<Shop />} />
      <Route path="product/:id" element={<ProductDetail />} />
      {/*  */}
      <Route path="cart/product" element={<Cart />} />
      <Route path="cart/product/checkout" element={<Checkout />} />

      {/*  */}
      <Route path="about" element={<About />} />
      <Route path="Contact" element={<Contact />} />
      <Route path="faq" element={<Faq />} />

      <Route path="Save/product" element={<Save />} />
      {/* <Route path="Save/product" element={<Save />} /> */}
    </Route>,
  ),
);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
