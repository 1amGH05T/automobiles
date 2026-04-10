import axios from "./axios";

export const getVehicles = async() => {
    const res = await axios.get("/vehicles");
    return res.data;
};