import { Outlet } from "react-router";
import Header from "./components/layout/Header/Header";
import Footer from "./components/layout/Footer/Footer";

function AppLayout() {
    return (
        <>
            <Header />
            <Outlet></Outlet>
            <Footer />
        </>
    );
}

export default AppLayout;
