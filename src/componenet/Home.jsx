import Nabvar from "./Navbar";
import Banner from "./Banner";
import AboutUs from "./AboutUs";
import WhyUs from "./WhyUs"
import Gallery from "./Gallery";
import Portfollio from "./Portfollio";

export default function Home() {
    return(
        <>
        <Banner />
        <Nabvar />
        <AboutUs />
        <WhyUs />
        <Gallery />
        <Portfollio />
        </>
    );
}