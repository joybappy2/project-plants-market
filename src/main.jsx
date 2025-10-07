import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Home from "./pages/Home.jsx";
import RootLayout from "./Layouts/RootLayout.jsx";
import PlantDetails from "./pages/PlantDetails.jsx";
import axios from "axios";
import LoadSpiin from "./components/LoadSpiin.jsx";
import Cart from "./pages/Cart.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    hydrateFallbackElement: <LoadSpiin></LoadSpiin>,
    children: [
      {
        index: true,
        Component: Home,
        loader: () => fetch("https://openapi.programming-hero.com/api/plants"),
      },

      {
        path: "/about",
        Component: About,
      },

      {
        path: "/contact",
        Component: Contact,
      },

      {
        path: "/plant-details/:id",
        Component: PlantDetails,
        loader: ({ params }) =>
          axios(`https://openapi.programming-hero.com/api/plant/${params.id}`),
      },

      {
        path: "/cart",
        Component: Cart,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
);
