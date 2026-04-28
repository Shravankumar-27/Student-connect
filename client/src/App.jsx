// App.jsx
import React, { useEffect, useState } from "react";
import {
    BrowserRouter as Router,
    Route,
    Routes,
    useNavigate,
} from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import axios from "axios";
import DonationForm from "./pages/DonationForm";
import Aboutus from "./pages/Aboutus";
import DonationList from "./pages/CommunityPage";
import Error from "./components/Error";
import DonationCard from "./components/DonationCard";

const SERVER = import.meta.env.VITE_SERVER;
const App = () => {
    const [loggedIn, setLoggedIn] = useState(false);
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await axios.post(`${SERVER}/auth/logout`);
            localStorage.removeItem("token");
            setLoggedIn(false);
            navigate("/");
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    return (
        // <Router>
        <div className="felx flex-col">
            <Header
                loggedIn={loggedIn}
                handleLogout={handleLogout}
                setLoggedIn={setLoggedIn}
            />
            <div className="pt-14">
                <Routes>
                    <Route
                        path="/"
                        element={<Login setLoggedIn={setLoggedIn} />}
                    />
                    <Route path="/home" element={<Home />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/add-donation" element={<DonationForm />} />
                    <Route path="/about" element={<Aboutus />} />
                    <Route path="/community" element={<DonationList />} />
                    <Route path="/donation/:id" element={<DonationCard />} />
                    <Route path="*" element={<Error />} />
                </Routes>
            </div>
        </div>
        // </Router>
    );
};

export default App;
