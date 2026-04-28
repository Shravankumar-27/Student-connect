import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";

const SERVER = import.meta.env.VITE_SERVER;

const Header = ({ loggedIn, handleLogout, setLoggedIn }) => {
    const [user, setUser] = useState(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            setLoggedIn(true);
            const fetchUserData = async () => {
                try {
                    const response = await axios.get(`${SERVER}/auth/verify`, {
                        headers: { Authorization: `Bearer ${token}` },
                    });
                    setUser(response.data);
                } catch (error) {
                    console.error("Failed to fetch user data:", error);
                }
            };
            fetchUserData();
        } else {
            setUser(null);
        }
    }, [loggedIn, setLoggedIn]);

    const toggleMenu = () => setMenuOpen(!menuOpen);

    return (
        <header className="fixed left-0 right-0 top-0 z-10 bg-gray-800 text-white shadow-md">
            <nav className="flex items-center justify-between px-4 py-3 md:px-6 md:py-4">
                {/* Mobile menu toggle on left */}
                <div className="flex items-center md:hidden flex-1">
                    <button
                        onClick={toggleMenu}
                        aria-label="Toggle Menu"
                        className="transition-transform transform duration-300"
                    >
                        {menuOpen ? (
                            <AiOutlineClose size={24} />
                        ) : (
                            <AiOutlineMenu size={24} />
                        )}
                    </button>
                </div>

                {/* Logo */}
                <div className="flex justify-center md:justify-start flex-1">
                    <img
                        src={"/donation-logo.png"}
                        alt="Resource Platform Logo"
                        className="h-10 cursor-pointer transition-transform duration-300 hover:scale-105"
                        onClick={() => navigate("/")}
                    />
                </div>

                {/* Navigation links */}
                <div className="hidden md:flex flex-1 justify-center space-x-6">
                    <Link to="/home" className="hover:text-gray-400">
                        Home
                    </Link>
                    <Link to="/about" className="hover:text-gray-400">
                        About
                    </Link>
                    <Link to="/community" className="hover:text-gray-400">
                        Resources
                    </Link>
                </div>

                {/* User Profile & Dropdown */}
                <div className="flex flex-1 justify-end w-fit">
                    <div className="flex items-center space-x-4 md:space-x-6">
                        <Link
                            to="/add-donation"
                            className="hidden md:block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-500"
                        >
                            Upload
                        </Link>

                        {/* User Icon and Dropdown */}
                        {loggedIn ? (
                            <div className="relative group" tabIndex={0}>
                                <div className="flex items-center cursor-pointer">
                                    <img
                                        src={"/user.jpg"}
                                        alt="User Icon"
                                        className="h-8 w-8 rounded-full"
                                    />
                                </div>
                                <div className="absolute right-0 mt-2 hidden group-hover:flex group-focus-within:flex flex-col bg-gray-700 text-white shadow-lg rounded-md py-2 w-32 z-20">
                                    <Link
                                        to="/profile"
                                        className="px-4 py-2 hover:bg-gray-600"
                                    >
                                        Profile
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="px-4 py-2 text-left hover:bg-gray-600 text-red-500"
                                    >
                                        Logout
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <Link
                                to="/"
                                className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-500"
                            >
                                Login
                            </Link>
                        )}
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden bg-gray-800 text-white py-4 px-6 transition-opacity duration-300">
                    <Link
                        to="/home"
                        onClick={toggleMenu}
                        className="block py-2 hover:text-gray-400"
                    >
                        Home
                    </Link>
                    <Link
                        to="/about"
                        onClick={toggleMenu}
                        className="block py-2 hover:text-gray-400"
                    >
                        About
                    </Link>
                    <Link
                        to="/community"
                        onClick={toggleMenu}
                        className="block py-2 hover:text-gray-400"
                    >
                        Community
                    </Link>
                    <Link
                        to="/add-donation"
                        onClick={toggleMenu}
                        className="block py-2 bg-blue-600 text-white rounded mt-4 text-center hover:bg-blue-500"
                    >
                        Upload
                    </Link>
                </div>
            )}
        </header>
    );
};

export default Header;
