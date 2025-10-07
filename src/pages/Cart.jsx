import React, { use } from "react";
import CartContext from "../components/CartContext";
import PlantCard from "../components/PlantCard";

const Cart = () => {
  const { cart } = use(CartContext);
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-[1140px] mx-auto my-5 px-2">
      {cart.map((plant, idx) => (
        <PlantCard key={idx} plant={plant}></PlantCard>
      ))}
    </div>
  );
};

export default Cart;
