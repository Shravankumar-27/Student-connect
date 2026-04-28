// src/services/donationService.js
import axios from 'axios';

const SERVER = import.meta.env.VITE_SERVER

export const fetchUserDonations = async (email) => {
    try {
        const response = await axios.get(`${SERVER}/donations/userdonations`, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        console.log(response, 'adfdsfg')
        return response.data;
    } catch (error) {
        console.error("Error fetching donations:", error);
        throw error;
    }
};


export const fetchDonations = async () => {
    const response = await axios.get(`${SERVER}/donations`, {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
    });
    return response.data;
};

export const deleteDonation = async (id) => {
    await axios.delete(`${SERVER}/donations/${id}`, {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
    });
};