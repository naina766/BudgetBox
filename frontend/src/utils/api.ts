import axios from "axios";
import { Budget } from "../types/budget";

const BASE_URL =
  import.meta.env.VITE_BACKEND_PUBLIC_API_URL || "http://localhost:5000/api/budget";

export const syncBudgetToServer = async ({
  userEmail,
  clientId,
  budget,
}: {
  userEmail: string;
  clientId: string;
  budget: Budget;
}) => {
  const res = await axios.post(`${BASE_URL}/sync`, { userEmail, clientId, budget });
  return res.data;
};

export const fetchLatestBudget = async (userEmail: string) => {
  const res = await axios.get(`${BASE_URL}/latest`, { params: { userEmail } });
  return res.data;
};
