// src/components/Profile.jsx
import React, { useEffect, useState } from "react";
import Shimmer from "./../components/Shimmer";
import { useNavigate } from "react-router-dom";
import { fetchUserDonations } from "../services/donationService";
import axios from "axios";
import { jwtDecode } from "jwt-decode";

const SERVER = import.meta.env.VITE_SERVER;

const Profile = () => {
    const [donations, setDonations] = useState([]);
    const [userDetails, setUserDetails] = useState(null); // State for user details
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const verifyUser = async () => {
            try {
                const response = await axios.get(`${SERVER}/auth/verify`, {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem(
                            "token"
                        )}`,
                    },
                });
                console.log(response);

                if (!(response.data.status === "verified")) {
                    navigate("/");
                } else {
                    fetchUserDetails(); // Fetch user details if verified
                    fetchDonations(); // Fetch donations
                }
            } catch (error) {
                console.error("User verification failed:", error);
                navigate("/");
            }
        };

        const fetchUserDetails = async () => {
            try {
                const response = await axios.get(
                    `${SERVER}/auth/user-details`,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem(
                                "token"
                            )}`,
                        },
                    }
                );
                console.log(response);
                const email = response.data.email;
                const clgId = email.split("@")[0].toUpperCase();

                const fullDetails = { ...response.data, clgId };

                setUserDetails(fullDetails);
            } catch (error) {
                console.error("Error fetching user details:", error);
            }
        };

        const fetchDonations = async () => {
            try {
                setLoading(true);
                const userEmail = await jwtDecode(
                    localStorage.getItem("token")
                );

                if (userEmail) {
                    const donationsList = await fetchUserDonations(
                        userEmail.email
                    );
                    console.log(donationsList, "donationlist");
                    setDonations(donationsList);
                }
            } catch (error) {
                console.error("Error fetching donations:", error);
            } finally {
                setLoading(false);
            }
        };

        verifyUser();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem("loggedIn");
        localStorage.removeItem("userEmail");
        localStorage.removeItem("token");
        navigate("/login");
    };

    if (loading) {
        return <Shimmer />;
    }

    return (
        <div className="max-w-3xl mx-auto p-6 bg-gray-100 rounded-lg shadow-md mt-10">
            {userDetails && (
                <div className="mb-8">
                    <h2 className="text-2xl font-semibold mb-2">
                        Welcome, {userDetails.name}
                    </h2>
                    <p className="text-gray-700">
                        <strong>Email:</strong> {userDetails.email}
                    </p>
                    <p className="text-gray-700">
                        <strong>Phone:</strong> {userDetails.phone}
                    </p>
                    <p className="text-gray-700">
                        <strong>Roll Number:</strong> {userDetails.clgId}
                    </p>
                </div>
            )}

            <h3 className="text-xl font-medium mb-6">Your Resources</h3>
            {donations.length > 0 ? (
                <ul className="space-y-6">
                    {donations.map((donation) => (
                        <li
                            key={donation._id}
                            className="p-4 bg-white rounded-lg shadow-md"
                        >
                            <h3 className="text-lg font-semibold">
                                {donation.title}
                            </h3>
                            <p className="text-gray-700">
                                {donation.description}
                            </p>
                            <p className="text-gray-600">
                                <strong>Name:</strong> {donation.donorName}
                            </p>
                            <p className="text-gray-600">
                                <strong>Email:</strong> {donation.email}
                            </p>
                            <p className="text-gray-600">
                                <strong>Phone:</strong> {donation.phone}
                            </p>
                            {donation.imageUrl && (
                                <img
                                    src={donation.imageUrl}
                                    alt={donation.title}
                                    className="mt-4 w-24 h-auto rounded"
                                />
                            )}
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-gray-700">No Resources found.</p>
            )}

            <button
                onClick={handleLogout}
                className="mt-8 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
                Sign Out
            </button>
        </div>
    );
};

export default Profile;
