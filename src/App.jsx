import { Routes, Route } from "react-router-dom";
import Layout from "@/components/layout/Layout/Layout";
import Home from "@/pages/Home/Home";
import About from "@/pages/About/About";
import Facilities from "@/pages/Facilities/Facilities";
import Rates from "@/pages/Rates/Rates";
import Gallery from "@/pages/Gallery/Gallery";
import Contact from "@/pages/Contact/Contact";
import Booking from "@/pages/Booking/Booking";
import NotFound from "@/pages/NotFound/NotFound";
// import useBubbles from "@/hooks/useBubbles";
import useLenis from "@/hooks/useLenis";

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
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}
