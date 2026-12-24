import { createBrowserRouter, Navigate } from "react-router";
import MainLayout from "./MainLayout";
import Home from "./pages/Home/Home";
import Tienda from "./pages/Tienda/Tienda";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: MainLayout,
        children: [
            { index: true, element: <Navigate to="/home" replace /> },
            { path: "home", Component: Home },
            { path: "store", Component: Tienda },
            {
                path: "about-us",
                Component: () => (
                    <>
                        <h1>Cargar pagina de nosotros</h1>
                    </>
                ),
            },
            { path: "*", element: <Navigate to="/home" replace /> },
        ],
    },
]);
