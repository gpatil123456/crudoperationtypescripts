import axios from "axios";
import type { User } from "../types/User";

const API_URL = "http://localhost:4000/users";

export const getUsers = async (): Promise<User[]> => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const createUser = async (user: User) => {
  return axios.post(API_URL, user);
};

export const updateUser = async (id: number, user: User) => {
  return axios.put(`${API_URL}/${id}`, user);
};

export const deleteUser = async (id: number) => {
  return axios.delete(`${API_URL}/${id}`);
};
