import axios from "axios";
import { apiUrl } from "@/utils/BaseUrl";


export async function getLeaderboard() {
  try {
    const response = await axios.get(`${apiUrl}users/leaderboard`);
    return response.data;
  } catch (err) {
    console.error("Erreur lors de la récupération du leaderboard :", err);
    throw err;
  }
}