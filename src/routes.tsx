import { createBrowserRouter, Navigate } from "react-router";
import MainLayout from "./MainLayout";
import Home from "./pages/Home/Home";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
        {index: true,  element: <Navigate to="/home" replace />},
        {path: "home", Component: Home},
        {path: "store", Component: () => (<><h1>Cargar pagina de tienda</h1></>)},
        {path: "about-us", Component: () => (<><h1>Cargar pagina de nosotros</h1></>)},
        {path: "*",  element: <Navigate to="/home" replace />}
    ]
  }
]);