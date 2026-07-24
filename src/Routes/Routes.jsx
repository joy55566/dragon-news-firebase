import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layout/HomeLayout";
import CategoryNews from "../Pages/CategoryNews";
import Home from "../Pages/Home";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout></HomeLayout>,
    children:[
      {
        path:"",
        Component:Home,
      },
      {
        path:"/category/:id",
        Component:CategoryNews,
        loader:()=>fetch("/news.json"),
      },
    ]
  },
  {
    path: "/auth",
    element: <h2>Authentication layout</h2>,
  },
  {
    path: "/news",
    element: <h2>News Layout</h2>,
  },
  {
    path: "/*",
    element: <h2>Error-404</h2>,
  },
]);

export default router;