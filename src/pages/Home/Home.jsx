import "./Home.css";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Attractions from "./sections/Attractions";
import Facilities from "./sections/Facilities";
import GalleryPreview from "./sections/GalleryPreview";
import CtaBand from "./sections/CtaBand";
import Reviews from "./sections/Reviews";

export default function Home() {
    return (
        <>
            <Hero />
            <About />
            <Attractions />
            <Facilities />
            <GalleryPreview />
            <Reviews />
            <CtaBand />
        </>
    );
}
