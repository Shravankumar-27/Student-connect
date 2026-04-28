import React, { useEffect, useState } from "react";
import { fetchDonations, deleteDonation } from "../services/donationService";
import Shimmer from "../components/Shimmer";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { verifyUser } from "../services/api";
import DonationCard2 from "../components/DonationCard2";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch, faTrash, faFilter } from "@fortawesome/free-solid-svg-icons";

const CommunityPage = () => {
    const [donations, setDonations] = useState([]);
    const [filteredDonations, setFilteredDonations] = useState([]);
    const [search, setSearch] = useState("");
    const [loggedIn, setLoggedIn] = useState(false);
    const [selectedType, setSelectedType] = useState("All");
    const [loading, setLoading] = useState(false);
    const [currentUserId, setCurrentUserId] = useState("");
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        try {
            const storedLoggedInState =
                localStorage.getItem("loggedIn") === "true";
            fetchDonationsData();
            setCurrentUserId(jwtDecode(localStorage.getItem("token")).id);
            if (!verifyUser()) navigate("/");
            setLoggedIn(storedLoggedInState);
        } catch (e) {
            navigate("/");
        }
    }, []);

    useEffect(() => {
        const queryParams = new URLSearchParams(location.search);
        const filter = queryParams.get("filter") || "All";
        setSelectedType(filter);
    }, [location]);

    const fetchDonationsData = async () => {
        try {
            setLoading(true);
            const donationsData = await fetchDonations();
            setDonations(donationsData);
            setFilteredDonations(donationsData); // Show all donations by default
            setLoading(false);
        } catch (error) {
            console.error("Error fetching donations:", error);
            setLoading(false);
        }
    };

    useEffect(() => {
        const filterDonations = () => {
            let filtered = donations;

            if (selectedType !== "All") {
                filtered = filtered.filter(
                    (donation) => donation.type === selectedType
                );
            }

            if (search) {
                filtered = filtered.filter(
                    (donation) =>
                        donation.title
                            .toLowerCase()
                            .includes(search.toLowerCase()) ||
                        donation.tags.some((tag) =>
                            tag.toLowerCase().includes(search.toLowerCase())
                        )
                );
            }

            setFilteredDonations(filtered);
        };

        filterDonations();
    }, [selectedType, search, donations]);

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this donation?")) {
            await deleteDonation(id);
            setDonations((donations) =>
                donations.filter((donation) => donation.id !== id)
            );
            setFilteredDonations((donations) =>
                donations.filter((donation) => donation.id !== id)
            );
        }
    };

    return (
        <div className="p-6 bg-gray-50 rounded-lg shadow-md">
            {/* Type Filter */}
            <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">
                    <FontAwesomeIcon icon={faFilter} className="mr-2" />
                    Type
                </label>
                <select
                    className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    onChange={(e) => setSelectedType(e.target.value)}
                    value={selectedType}
                >
                    <option value="All">All</option>
                    <option value="Software">Software</option>
                    <option value="Hardware">Hardware</option>
                </select>
            </div>

            {/* Search Input */}
            <div className="mb-8 flex items-center space-x-2">
                <input
                    type="text"
                    placeholder="Search by Title or Tags"
                    className="border border-gray-300 p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-150 ease-in-out"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <button
                    onClick={() => {}}
                    className="bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition duration-150 ease-in-out"
                >
                    <FontAwesomeIcon icon={faSearch} />
                </button>
            </div>

            {/* Donation Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {loading ? (
                    <Shimmer />
                ) : filteredDonations.length === 0 ? (
                    <p className="text-gray-700 text-lg">No Resources Yet</p>
                ) : (
                    filteredDonations.map((item) => (
                        <Link
                            to={`/Donation/${item._id}`}
                            key={item._id}
                            state={{ item }}
                        >
                            <DonationCard2
                                item={item}
                                currentUserId={currentUserId}
                                onDelete={handleDelete}
                                loggedIn={loggedIn}
                            />
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
};

export default CommunityPage;
