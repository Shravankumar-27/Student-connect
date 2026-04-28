import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { verifyUser } from "../services/api";
import { toast } from "react-toastify";

const SERVER = import.meta.env.VITE_SERVER;
const Login = ({ setLoggedIn }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [isLogin, setIsLogin] = useState(true);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        async function verify() {
            const response = await verifyUser();
            if (response) {
                setLoggedIn(true);
                navigate("/home");
            }
        }
        verify();
    }, [setLoggedIn, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const collegeEmailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.ac\.in$/;

        if (!isLogin && !collegeEmailRegex.test(email)) {
            setError("Please use a valid college email ID");
            return;
        }

        if (!isLogin && password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        try {
            const endpoint = `${SERVER}${
                isLogin ? "/auth/login" : "/auth/signup"
            }`;
            const userData = isLogin
                ? { email, password }
                : { email, password, name, phone };
            const response = await axios.post(endpoint, userData);
            console.log(response);
            toast.success(response.data.message);
            if (isLogin) {
                localStorage.setItem("token", response.data.token);
                setLoggedIn(true);
                navigate("/home");
            } else {
                toast.success("Signup successful! Please log in.");
                setIsLogin(true);
            }
        } catch (error) {
            console.error(error);
            setError(error.response?.data?.message || "An error occurred");
            toast.error(error.response?.data?.message || "An error occurred");
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 pt-4">
            <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
                <h2 className="text-3xl font-semibold text-center text-gray-800">
                    {isLogin ? "Welcome Back" : "Create an Account"}
                </h2>
                <p className="text-center text-gray-500">
                    {isLogin ? "Sign in to continue" : "Sign up to get started"}
                </p>
                <form onSubmit={handleSubmit} className="space-y-5">
                    {!isLogin && (
                        <>
                            <div>
                                <label
                                    htmlFor="name"
                                    className="text-sm font-medium text-gray-600"
                                >
                                    Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                    className="block w-full px-4 py-2 mt-2 text-gray-800 bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                                />
                            </div>
                            <div>
                                <label
                                    htmlFor="phone"
                                    className="text-sm font-medium text-gray-600"
                                >
                                    Phone Number
                                </label>
                                <input
                                    type="text"
                                    id="phone"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    required
                                    className="block w-full px-4 py-2 mt-2 text-gray-800 bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                                />
                            </div>
                        </>
                    )}
                    <div>
                        <label
                            htmlFor="email"
                            className="text-sm font-medium text-gray-600"
                        >
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="block w-full px-4 py-2 mt-2 text-gray-800 bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>
                    <div>
                        <label
                            htmlFor="password"
                            className="text-sm font-medium text-gray-600"
                        >
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="block w-full px-4 py-2 mt-2 text-gray-800 bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>
                    {!isLogin && (
                        <div>
                            <label
                                htmlFor="confirmPassword"
                                className="text-sm font-medium text-gray-600"
                            >
                                Confirm Password
                            </label>
                            <input
                                type="password"
                                id="confirmPassword"
                                value={confirmPassword}
                                onChange={(e) =>
                                    setConfirmPassword(e.target.value)
                                }
                                required
                                className="block w-full px-4 py-2 mt-2 text-gray-800 bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                        </div>
                    )}
                    {error && <p className="text-sm text-red-500">{error}</p>}
                    <button
                        type="submit"
                        className="w-full py-2 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    >
                        {isLogin ? "Login" : "Sign Up"}
                    </button>
                </form>
                <p className="text-sm text-center text-gray-600">
                    {isLogin
                        ? "Don't have an account? "
                        : "Already have an account? "}
                    <button
                        className="font-medium text-blue-600 hover:underline focus:outline-none"
                        onClick={() => setIsLogin(!isLogin)}
                    >
                        {isLogin ? "Sign Up" : "Login"}
                    </button>
                </p>
            </div>
        </div>
    );
};

export default Login;
