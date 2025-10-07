import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Outlet, useNavigation } from "react-router";
import LoadSpiin from "../components/LoadSpiin";
import { useState } from "react";
import CartContext from "../components/CartContext";

const RootLayout = () => {
  const navigation = useNavigation();
  const [cart, setCart] = useState([]);

  return (
    <>
      <CartContext value={{ cart, setCart }}>
        <header>
          <Navbar></Navbar>
        </header>

        {navigation.state === "loading" ? (
          <LoadSpiin></LoadSpiin>
        ) : (
          <main className="min-h-[calc(100vh-290px)]">
            <Outlet></Outlet>
          </main>
        )}

        <footer>
          <Footer></Footer>
        </footer>
      </CartContext>
    </>
  );
};

export default RootLayout;
