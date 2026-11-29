import { createBrowserRouter } from "react-router-dom";
import Layout from "../Layout";
import Auth from "../Pages/Auth";
import Dashboard from "../Pages/Dashboard";
import ImageStudio from "../Pages/ImageStudio";
import NotFound from "../NotFound";
import Protected from "./Protected";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "auth",
        element: <Auth />,
      },
      {
        element: <Protected />,
        children: [
          {
            index: true,
            element: <Dashboard/>,
          },
          {
            path: "imageStudio/:id",
            element: <ImageStudio />,
          },
        ],
      },
    ],
  },

  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;
