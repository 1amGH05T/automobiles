import axios from "./axios";

export const loginUser = async (data: { email: string; password: string }) => {
  const res = await axios.post("/auth/login", data);
  return res.data;
};