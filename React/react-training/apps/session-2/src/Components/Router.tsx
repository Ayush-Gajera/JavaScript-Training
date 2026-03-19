import { createBrowserRouter,type RouteObject  } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
const router: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
    errorElement: <h1>404 Not Found</h1>,
    children: [
      {
        index: true,
        element: <Home />,
      },
    ],
  },
  {
    path: "/about",
    element: <About />,
    errorElement: <h1>404 Not Found</h1>,
    children: [
      {
        index: true,
        element: <About />,
      },
    ],
  },
];
const Router= createBrowserRouter(router);
export default Router;

    
