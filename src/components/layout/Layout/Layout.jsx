import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

export default function Layout() {
    const { pathname, hash } = useLocation();
    const isHome = pathname === "/";

    // Every page starts at the top, unless the link points at a section (#id)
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
