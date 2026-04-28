// src/components/Aboutus.jsx
import React from "react";

const Aboutus = () => {
    return (
        <div className="max-w-6xl mx-auto p-6">
            <section className="text-center py-16 bg-gradient-to-r from-blue-500 to-blue-700 text-white">
                <div className="space-y-6">
                    <h1 className="text-4xl font-bold">About Us</h1>
                    <p className="text-lg max-w-2xl mx-auto">
                        Innovating the future through technology and creativity.
                        Our team is passionate about delivering cutting-edge
                        solutions to drive growth and success.
                    </p>
                </div>
            </section>

            <section className="py-12">
                <h2 className="text-3xl font-semibold text-center mb-4">
                    Our Mission
                </h2>
                <p className="text-center max-w-3xl mx-auto text-gray-700">
                    We aim to create revolutionary products that transform
                    industries and enhance the quality of life. With innovation
                    at our core, we bridge the gap between technology and
                    people.
                </p>
            </section>

            <section className="py-12">
                <h2 className="text-3xl font-semibold text-center mb-6">
                    Our Core Values
                </h2>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 text-center">
                    <div className="p-6 bg-white rounded-lg shadow-md">
                        <h3 className="text-xl font-semibold mb-2">
                            Innovation
                        </h3>
                        <p className="text-gray-700">
                            We prioritize forward-thinking and embrace new ideas
                            that challenge the status quo.
                        </p>
                    </div>
                    <div className="p-6 bg-white rounded-lg shadow-md">
                        <h3 className="text-xl font-semibold mb-2">
                            Integrity
                        </h3>
                        <p className="text-gray-700">
                            Our commitment to honesty and transparency drives
                            everything we do.
                        </p>
                    </div>
                    <div className="p-6 bg-white rounded-lg shadow-md">
                        <h3 className="text-xl font-semibold mb-2">
                            Excellence
                        </h3>
                        <p className="text-gray-700">
                            We strive for the highest standards in every product
                            and service we deliver.
                        </p>
                    </div>
                    <div className="p-6 bg-white rounded-lg shadow-md">
                        <h3 className="text-xl font-semibold mb-2">
                            Collaboration
                        </h3>
                        <p className="text-gray-700">
                            We believe that teamwork and diverse perspectives
                            yield the best results.
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-12">
                <h2 className="text-3xl font-semibold text-center mb-6">
                    Meet Our Team
                </h2>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 text-center">
                    <div className="space-y-3">
                        <div className="h-24 w-24 mx-auto rounded-full bg-gray-300"></div>
                        <h3 className="text-xl font-semibold">Amarendar</h3>
                    </div>
                    <div className="space-y-3">
                        <div className="h-24 w-24 mx-auto rounded-full bg-gray-300"></div>
                        <h3 className="text-xl font-semibold">Shravan</h3>
                    </div>
                    <div className="space-y-3">
                        <div className="h-24 w-24 mx-auto rounded-full bg-gray-300"></div>
                        <h3 className="text-xl font-semibold">Rohitsen</h3>
                    </div>
                    
                </div>
            </section>
        </div>
    );
};

export default Aboutus;
