import React from "react";
import Banner from "../components/Banner";
import Poster from "../components/Poster";

export default function HomePage() {
    return (
        <div className="home-page">
            <Banner />
            <div className="py-5">
                <Poster />
            </div>
        </div>
    );
}
