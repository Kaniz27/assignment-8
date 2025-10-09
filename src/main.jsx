import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom"; 
import MainLayOut from "./Layout/MainLayOut";
import Home from "./Pages/Home";
import PhoneDetails from "./Pages/PhoneDetails";


const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayOut />, 
    children: [
      {
        index: true,
        element: <Home />,
        loader: () => fetch("../public/Data.json"), 
        hydrateFallbackElement: <p>Loading, Please Wait....</p>,
      },
      {
        path:'/phonedetails/:id',
        element:<PhoneDetails></PhoneDetails>,
         loader: () => fetch("../public/Data.json"), 
      }
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
