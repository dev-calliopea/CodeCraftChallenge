import axios from "axios";
import { apiUrl } from "@/utils/BaseUrl";
import { getToken } from "@/utils/userUtils";
const token = getToken();

export async function GetUserSubmissions(userId) {
    try {
        const response = await axios.get(`${apiUrl}submissions/`,
            {
                params: {
                    user_id: userId,
                },
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        return response.data;
    } catch (error) {
        console.error("Erreur lors de la récupération des soumissions :", error);
        throw error;
    }
}