import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import MainLayout from "./MainLayout";
import Home from "./pages/Home/Home";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/home" element={<MainLayout></MainLayout>}>
          <Route index element={<Home />}></Route>
        </Route>
        <Route path="/store" element={<MainLayout></MainLayout>}>
          <Route index element={<h1>Cargar pagina de tienda</h1>}></Route>
        </Route>
        <Route path="/about-us" element={<MainLayout></MainLayout>}>
          <Route index element={<h1>Cargar pagina de nosotros</h1>}></Route>
        </Route>

        <Route path="/" element={<Navigate to="/home"></Navigate>}></Route>
        <Route path="*" element={<Navigate to="/home"></Navigate>}></Route>
      </Routes>
    </BrowserRouter>
  );
};
