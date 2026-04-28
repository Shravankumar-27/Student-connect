import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    fetchDonationDetails,
    fetchMessages,
    sendMessage,
} from "../services/api";
import { jwtDecode } from "jwt-decode";
import { deleteDonation } from "../services/donationService";

const DonationCard = () => {
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);
    const [currentUser, setCurrentUser] = useState(null);
    const { id } = useParams();
    const navigate = useNavigate();
    const [item, setItem] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const messagesData = await fetchMessages(id);
                setMessages(messagesData);
            } catch (error) {
                console.error("Failed to fetch messages:", error);
            }
        };

        const token = localStorage.getItem("token");
        if (token) {
            const decodedToken = jwtDecode(token);
            setCurrentUser(decodedToken);
        }

        const fetchDonation = async () => {
            try {
                const donationData = await fetchDonationDetails(id);
                setItem(donationData);
            } catch (error) {
                console.error("Failed to fetch donation details:", error);
            }
        };

        fetchDonation();
        fetchData();
    }, [id]);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (message.trim()) {
            try {
                const newMessage = await sendMessage(id, {
                    message,
                    senderId: currentUser.email,
                    senderName: currentUser.email,
                });
                setMessages([...messages, newMessage]);
                setMessage("");
            } catch (error) {
                console.error("Failed to send message:", error);
            }
        }
    };

    const handleDelete = async () => {
        try {
            await deleteDonation(id);
            navigate("/community");
        } catch (error) {
            console.error("Failed to delete donation:", error);
        }
    };

    if (!item) {
        return (
            <div className="animate-pulse text-center text-gray-500">
                Loading...
            </div>
        );
    }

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
                {currentUser?.id === item.userId && (
                    <button
                        onClick={handleDelete}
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

            <div className="mt-8">
                <h4 className="font-semibold text-lg text-gray-800">
                    Messages
                </h4>
                <div className="mt-3 space-y-3">
                    {messages.length > 0 ? (
                        messages.map((msg) => (
                            <div
                                key={msg._id}
                                className="bg-gray-200 p-3 rounded-lg"
                            >
                                <strong>{msg.senderName}:</strong> {msg.message}
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-500">No messages yet.</p>
                    )}
                </div>

                <form
                    onSubmit={handleSendMessage}
                    className="mt-6 flex items-center"
                >
                    <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Type a message"
                        className="flex-grow px-4 py-2 border rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                        type="submit"
                        className="px-4 py-2 bg-blue-600 text-white rounded-r-md hover:bg-blue-700"
                    >
                        Send
                    </button>
                </form>
            </div>
        </div>
    );
};

export default DonationCard;
