import axios from "axios";

const API = axios.create({
    baseURL: "https://formconnect-backend.onrender.com"
});

export default API;