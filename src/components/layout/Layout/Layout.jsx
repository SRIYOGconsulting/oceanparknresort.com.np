import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

export default function Layout() {
    const { pathname, hash } = useLocation();
    const isHome = pathname === "/";

    useEffect(() => {
        if (hash) {
            const target = document.getElementById(
                decodeURIComponent(hash.slice(1))
            );
            if (target) {
                target.scrollIntoView();
                return;
            }
        }
        window.scrollTo(0, 0);
    }, [pathname, hash]);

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
