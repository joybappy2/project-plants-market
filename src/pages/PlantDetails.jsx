// import axios from "axios";
// import { useEffect, useState } from "react";

import { use } from "react";
import { useLocation } from "react-router";
import CartContext from "../components/CartContext";

// import { Link, useLoaderData, useParams } from "react-router";
const PlantDetails = () => {
  // const params = useParams();
  // const [plant, setPlant] = useState("");
  // useEffect(() => {
  //   fetch(`https://openapi.programming-hero.com/api/plant/${params.id}`).then(
  //     (res) => res.json().then((data) => setPlant(data.plants))
  //   );
  // }, []);
  // axios(`https://openapi.programming-hero.com/api/plant/${params.id}`).then(data=>setPlant(data.data.plants))

  // collecting data using useLocation through link and state (without fething)
  // const location = useLocation()
  // console.log(location.state)
  // const { name, image, description, category, price } = location.state;

  // collecting data using useLoader and loader in path
  // const data = useLoaderData();
  // const { name, image, description, category, price } = data.data.plants;

  const location = useLocation();
  const { name, image, description, category, price } =
    location?.state?.plant || {};

  const { setCart } = use(CartContext);

  return (
    <>
      <div className="card bg-base-100 shadow-lg w-[740px] mx-auto my-5">
        <figure>
          <img
            className="h-[580px] w-full object-cover"
            src={image}
            alt="plant"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">
            {name}
            <div className="badge badge-soft">{price}$</div>
          </h2>
          <p className=" text-justify">{description}</p>
          <div className="card-actions justify-end">
            <div className="bg-green-50 rounded-lg px-2 py-1 text-green-500">
              {category}
            </div>
          </div>

          <button
            onClick={() => setCart((pre) => [...pre, location?.state?.plant])}
            className="btn btn-primary bg-green-600 border-none"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </>
  );
};

export default PlantDetails;
