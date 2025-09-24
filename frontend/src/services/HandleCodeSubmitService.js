import axios from "axios";
import { toaster } from "@/components/ui/toaster";
import { apiUrl } from "@/utils/BaseUrl";
import { getToken } from "@/utils/userUtils";
const token = getToken();

export async function HandleCodeSubmit({ code, language, setLoading, setOutput, challengeId }) {
    setLoading(true);
    try {
        const encodedCode = btoa(code);
        const { data } = await axios.post(`${apiUrl}submissions/`, {
            source_code: encodedCode,
            language_id: language.id,
            challenge_id: challengeId
        }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        setOutput({
            overallStatus: data.overallStatus,
            judge0Error: data.judge0Error,
        });

        toaster.create({
            title: "Exécution réussie",
            description: data.output ?? "Aucun résultat retourné",
            status: "success",
            type: "success",
            duration: 5000,
            isClosable: true,
        });
    } catch (err) {
        console.error("Erreur lors de l'exécution du code:", err);
        toaster.create({
            title: "Erreur d’exécution",
            description: err.response?.data?.message || err.message,
            status: "error",
            type: "error",
            duration: 5000,
            isClosable: true,
        });
    } finally {
        setLoading(false);
    }
}
