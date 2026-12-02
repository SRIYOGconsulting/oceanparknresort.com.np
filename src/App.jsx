import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "@/components/layout/Layout/Layout";
import PageSkeleton from "@/components/ui/PageSkeleton/PageSkeleton";
import Home from "@/pages/Home/Home";
// import useBubbles from "@/hooks/useBubbles";
import useLenis from "@/hooks/useLenis";

// Inner pages load on demand; PageSkeleton shows while their code arrives
const About = lazy(() => import("@/pages/About/About"));
const Facilities = lazy(() => import("@/pages/Facilities/Facilities"));
const Rates = lazy(() => import("@/pages/Rates/Rates"));
const Gallery = lazy(() => import("@/pages/Gallery/Gallery"));
const Contact = lazy(() => import("@/pages/Contact/Contact"));
const Booking = lazy(() => import("@/pages/Booking/Booking"));
const NotFound = lazy(() => import("@/pages/NotFound/NotFound"));

export default function App() {
    useLenis();
    // useBubbles();

    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/facilities" element={<Facilities />} />
                <Route path="/rates" element={<Rates />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/booking" element={<Booking />} />
            </Route>
            <Route
                path="*"
                element={
                    <Suspense fallback={<PageSkeleton />}>
                        <NotFound />
                    </Suspense>
                }
            />
        </Routes>
    );
}
