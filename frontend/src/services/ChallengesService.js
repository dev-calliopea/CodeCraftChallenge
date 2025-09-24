import axios from "axios";
import { toaster } from "@/components/ui/toaster";
import { apiUrl } from "@/utils/BaseUrl";

export async function challengeService({ setLoading, challengeId, setChallenge }) {
    setLoading(true);
    try {
        const { data } = await axios.get(`${apiUrl}challenges/${challengeId}`);
        setChallenge(data);
    } catch (err) {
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

export async function challengesService({ setLoading, setChallenges }) {
    setLoading(true);
    try {
        const { data } = await axios.get(`${apiUrl}challenges`);
        setChallenges(data.challenges);
    } catch (err) {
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
