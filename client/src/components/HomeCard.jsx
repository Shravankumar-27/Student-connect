import React from "react";
import { useNavigate } from "react-router-dom";

const HomeCard = ({ title, backgroundImage, filter }) => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/community?filter=${filter}`);
    };

    return (
        <div
            className="w-60 h-60 lg:w-72 lg:h-72 overflow-hidden relative cursor-pointer bg-[#f1f5f9] shadow-[0px_7.33333px_16.6667px_rgba(0,0,0,0.25)] rounded-[3rem] flex justify-center items-center dark:bg-[#E7E5E4] dark:!shadow-[0px_2px_24.6667px_rgba(168,162,158,0.75)] anti-mobile:rounded-[2rem]"
            style={{ backgroundImage: `url(${backgroundImage})` }}
            onClick={handleClick}
        >
            <div className="flex items-center justify-center relative w-full h-full bg-white bg-opacity-20 p-4 rounded-lg">
                <h3 className="relative w-[26rem] monu hero-section:text-3xl text-4xl lg:text-5xl font-bold text-[#0F172A] flex items-center justify-center dark:text-white hero-section-sm:text-center hero-section-sm:flex-col hero-section-sm:gap-1 hero-section-sm:text-gray-200 mobile:text-[1.75rem]">
                    {title}
                </h3>
            </div>
        </div>
    );
};

export default HomeCard;
