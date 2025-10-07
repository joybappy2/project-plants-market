import React, { use } from "react";
import { useNavigate } from "react-router";
import CartContext from "./CartContext";

const PlantCard = ({ plant }) => {
  const { setCart } = use(CartContext);

  const { id, name, image, description, category, price } = plant;

  const navigate = useNavigate();
  return (
    <>
      <div className="card bg-base-100 shadow-lg">
        <figure>
          <img className="h-56 w-full object-cover" src={image} alt="plant" />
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

          {/* <Link state={plant}  to={`/plant-details/${id}`} className="btn btn-primary bg-[#fe8039] border-none">
            View Details
          </Link> */}

          <button
            onClick={() =>
              navigate(`/plant-details/${id}`, { state: { plant } })
            }
            className="btn btn-primary bg-[#fe8039] border-none"
          >
            View Details
          </button>

          <button
            onClick={() => setCart((prev) => [...prev, plant])}
            className="btn btn-primary bg-green-600 border-none"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </>
  );
};

export default PlantCard;
