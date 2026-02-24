import { createBrowserRouter } from "react-router-dom";
import RegionPage from "./RegionPage.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RegionPage />,
    loader: async () => {
      const res = await fetch("/data/indonesia_regions.json");
      return res.json();
    },
  },
]);
