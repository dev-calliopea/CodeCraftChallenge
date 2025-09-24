import axios from "axios";
import { toaster } from "@/components/ui/toaster";
import { apiUrl } from "@/utils/BaseUrl";

export async function login({ setLoading, user }) {
    setLoading(true);
    try {
        const response = await axios.post(`${apiUrl}auth/login`, user, {
            headers: {
                "Content-Type": "application/json",
            },
        });
        if (response.status === 200) {
            localStorage.setItem("token", response.data.token);
            delete response.data.token;
            localStorage.setItem("user", JSON.stringify(response.data));
            toaster.create({
                title: "Connexion réussie",
                description: "Bienvenue sur notre application !",
                status: "success",
                type: "success",
                duration: 5000,
                isClosable: true,
            });
            setTimeout(() => {
                window.location.reload();
            }, 2000);
        }
    } catch (err) {
        if (err.response.status === 400) {
            toaster.create({
                title: "Identifiants invalides",
                description: err.response?.data?.error || err.message,
                status: "error",
                type: "error",
                duration: 5000,
                isClosable: true,
            });
        } else if (err.response.status === 500) {
            toaster.create({
                title: "Erreur interne du serveur",
                description: err.response?.data?.error || err.message,
                status: "error",
                type: "error",
                duration: 5000,
                isClosable: true,
            });
        }
    } finally {
        setLoading(false);
    }
}

export async function register({ setLoading, user }) {
    setLoading(true);
    try {
        const response = await axios.post(`${apiUrl}auth/register`, user, {
            headers: {
                "Content-Type": "application/json",
            },
        });
        if (response.status === 201) {
            toaster.create({
                title: "Inscription réussie",
                description: "Vous pouvez maintenant vous connecter.",
                status: "success",
                type: "success",
                duration: 5000,
                isClosable: true,
            });
            setTimeout(() => {
                window.location.reload();
            }, 2000);
        }
    } catch (err) {
        if (err.response.status === 400) {
            toaster.create({
                title: "Email déjà existant",
                description: err.response?.data?.error || err.message,
                status: "error",
                type: "error",
                duration: 5000,
                isClosable: true,
            });
        }
        else if (err.response.status === 500) {
            toaster.create({
                title: "Erreur interne du serveur",
                description: err.response?.data?.error || err.message,
                status: "error",
                type: "error",
                duration: 5000,
                isClosable: true,
            });
        } else {
            toaster.create({
                title: "Erreur d’exécution",
                description: err.response?.data?.message || err.message,
                status: "error",
                type: "error",
                duration: 5000,
                isClosable: true,
            });
        }

    } finally {
        setLoading(false);
    }
}

export async function logout() {
    try {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = '/';
    } catch (err) {
        console.error("Erreur lors de la déconnexion:", err);
    }
}
