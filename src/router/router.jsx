import { createBrowserRouter } from "react-router-dom";
import Catalog from "../pages/Catalog";
import { data } from "../data/data";

export const loader = async () => {
  return data;
};

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Catalog />,
    loader,
  },
]);