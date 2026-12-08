import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Banner from "@/components/Home/Banner";
import FeaturedBikes from "@/components/Home/FeaturedBikes";
import NewBikesAnnouncement from "@/components/Home/NewBikesAnnouncement";
import Welcome from "@/components/Home/Welcome";
import Testimonials from "@/components/Home/Testimonials";
import CallToAction from "@/components/Home/CallToAction";

const Home = () => {
    useEffect(() => {
        AOS.init({ duration: 700, easing: "ease-out-cubic", once: true, offset: 60 });
    }, []);

    return (
        <div className="overflow-x-hidden bg-background">
            <Banner />
            <FeaturedBikes />
            <NewBikesAnnouncement />
            <Welcome />
            <Testimonials />
            <CallToAction />
        </div>
    );
};

export default Home;
