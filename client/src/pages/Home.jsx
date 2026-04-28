import React from "react";
import { useNavigate } from "react-router-dom";
import HomeCard from "../components/HomeCard";

const Home = () => {
    const navigate = useNavigate();

    const handleSearch = () => {
        navigate("/community");
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <section className="text-center py-12 bg-gray-100 w-full">
                <h2 className="text-4xl font-semibold mb-8">
                    Welcome to Student Connect
                </h2>
                <p className="mb-12 max-w-2xl mx-auto text-lg">
                    A platform where you exchange hardware
                    and software resources to support various educational causes.
                </p>
                <div className="flex justify-center space-x-4 mb-8">
                    <button
                        className="bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition duration-150 ease-in-out"
                        onClick={() => navigate("/add-donation")}
                    >
                        Upload Now
                    </button>
                    <button
                        className="bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition duration-150 ease-in-out"
                        onClick={handleSearch}
                    >
                        Search Resources
                    </button>
                </div>
            </section>

            <section className="text-center py-8">
                <h3 className="text-3xl font-semibold mb-8">Choose Topic</h3>
                <div className="flex justify-center space-x-8">
                    <HomeCard
                        title="Explore Hardware"
                        description="Upload hardware to support various educational causes and make a tangible impact."
                        buttonText="Explore Hardware"
                        buttonAction={() => navigate("/hardware")}
                        backgroundImage="https://png.pngtree.com/thumb_back/fh260/background/20230704/pngtree-office-essentials-technology-and-gadgets-illustration-featuring-laptop-printer-camera-tablet-image_3748458.jpg"
                        filter="Hardware"
                    />
                    <HomeCard
                        title="Explore Software"
                        description="Upload software to support various educational causes and make a tangible impact."
                        buttonText="Explore Software"
                        buttonAction={() => navigate("/software")}
                        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdlgkHlTmgOdWKP5mNA5qsxMdzA4Bclc0_MQ&s"
                        filter="Software"
                    />
                </div>
            </section>
        </div>
    );
};

export default Home;
