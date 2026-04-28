import React from "react";
import axios from "axios";

const DonationCard2 = ({ item, onDelete, currentUserId }) => {
    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-lg">
            {item.imageUrl && (
                <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-64 object-cover rounded-lg shadow-md"
                />
            )}

            <div className="mt-6 flex justify-between items-center">
                <h3 className="text-2xl font-bold text-gray-900">
                    {item.title}
                </h3>
                {currentUserId?.id === item.userId && (
                    <button
                        onClick={onDelete}
                        className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 focus:outline-none"
                    >
                        Delete
                    </button>
                )}
            </div>
            <p className="text-gray-600 mt-3">{item.description}</p>

            <div className="bg-gray-100 p-5 rounded-lg mt-6 shadow-sm">
                <h4 className="font-semibold text-gray-800 mb-3">
                    Student Information
                </h4>
                <p>
                    <strong>Name:</strong> {item.donorName}
                </p>
                <p>
                    <strong>Email:</strong> {item.email}
                </p>
                <p>
                    <strong>Phone:</strong> {item.phone}
                </p>
            </div>
        </div>
    );
};

export default DonationCard2;
