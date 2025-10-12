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
import BookNowButton from "./Layout/BookNowButton";
import { Toaster } from "react-hot-toast";
import Appointments from "./Pages/Appointment";
import BlogsPage from "./Pages/BlogsPage";
import ErrorPage from "./Pages/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayOut />,
    errorElement:<ErrorPage></ErrorPage> ,
    children: [
      {
        index: true,
        element: <Home />,
        loader: () => fetch("../public/Data.json"), 
        hydrateFallbackElement: <p>Loading, Please Wait....</p>,
      },
      {
        path:'/phonedetails/:id',
        element:<PhoneDetails />,
        loader: () => fetch("../public/Data.json"), 
      },
      {
  path: "/booking/:id",
  element: <BookNowButton doctor={{ id: 1, name: "John Smith", fee: 500 }} />
}
,

      {
  path: '/appointments',
  element: <Appointments />,
}

    ],
  },
  {
path:'/blogspage',
element:<BlogsPage></BlogsPage>
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
    <Toaster position="top-right" reverseOrder={false} />
  </StrictMode>
);
