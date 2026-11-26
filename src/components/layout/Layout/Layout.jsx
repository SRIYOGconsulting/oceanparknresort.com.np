import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

export default function Layout() {
    const { pathname } = useLocation();
    const isHome = pathname === "/";

    // Every page starts at the top
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <>
            <Navbar />
            <main className={isHome ? "" : "page-offset"}>
                <Outlet />
            </main>
            <Footer />
        </>
    );
}
