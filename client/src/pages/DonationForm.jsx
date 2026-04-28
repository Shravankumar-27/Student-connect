import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const SERVER = import.meta.env.VITE_SERVER;

const DonationForm = () => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [donorName, setDonorName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [location, setLocation] = useState("");
    const [type, setType] = useState(""); // New state for type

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
                }
            } catch (error) {
                console.error("User verification failed:", error);
                navigate("/");
            }
        };
        verifyUser();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("title", title);
        formData.append("description", description);
        formData.append("image", imageUrl);
        formData.append("donorName", donorName);
        formData.append("email", email);
        formData.append("phone", phone);
        formData.append("location", location);
        formData.append("type", type);

        try {
            const response = await axios.post(
                `${SERVER}/donations/upload`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                        Authorization: `Bearer ${localStorage.getItem(
                            "token"
                        )}`,
                    },
                }
            );
            toast.success(response.data.message);
        } catch (error) {
            console.error("Error uploading resource:", error);
            toast.error("Failed to upload resource.");
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 pt-4">
            <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-lg">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="text"
                        placeholder="Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        className="block w-full p-2 border border-gray-300 rounded-md"
                    />
                    <textarea
                        placeholder="Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                        className="block w-full p-2 border border-gray-300 rounded-md"
                    />
                    <input
                        type="file"
                        onChange={(e) => setImageUrl(e.target.files[0])}
                        className="block w-full p-2 border border-gray-300 rounded-md"
                    />
                    <input
                        type="text"
                        placeholder="Student Name"
                        value={donorName}
                        onChange={(e) => setDonorName(e.target.value)}
                        required
                        className="block w-full p-2 border border-gray-300 rounded-md"
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="block w-full p-2 border border-gray-300 rounded-md"
                    />
                    <input
                        type="text"
                        placeholder="Phone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        className="block w-full p-2 border border-gray-300 rounded-md"
                    />
                    <input
                        type="text"
                        placeholder="Location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        required
                        className="block w-full p-2 border border-gray-300 rounded-md"
                    />
                    <fieldset className="border border-gray-300 rounded-md p-2">
                        <legend className="text-sm font-semibold">Type</legend>
                        {["Software", "Hardware"].map((t) => (
                            <label key={t} className="block">
                                <input
                                    type="radio"
                                    name="type"
                                    value={t}
                                    checked={type === t}
                                    onChange={() => setType(t)}
                                    required
                                    className="mr-2"
                                />
                                {t}
                            </label>
                        ))}
                    </fieldset>
                    <button
                        type="submit"
                        className="w-full bg-blue-500 text-white p-3 rounded-md hover:bg-blue-600"
                    >
                        Submit Resource
                    </button>
                </form>
            </div>
        </div>
    );
};

export default DonationForm;
