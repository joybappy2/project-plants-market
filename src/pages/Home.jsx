import {} from "react";
import PlantCard from "../components/PlantCard";
import { useLoaderData } from "react-router";

const Home = () => {
  // const [plants, setPlants] = useState([]);

  // useEffect(() => {
  //   fetch("https://openapi.programming-hero.com/api/plants").then((res) =>
  //     res.json().then((data) => setPlants(data.plants))
  //   );
  // }, []);

  const data = useLoaderData();
  const plants = data?.plants || [];

  return (
    <>
      <h1 className="text-4xl text-center font-semibold mt-5">All Plants</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-[1140px] mx-auto my-5 px-2">
        {plants.map((plant) => (
          <PlantCard key={plant?.id} plant={plant}></PlantCard>
        ))}
      </div>
    </>
  );
};

export default Home;
