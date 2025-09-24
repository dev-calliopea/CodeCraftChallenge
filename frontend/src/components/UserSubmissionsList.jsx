import React, { useEffect, useState } from "react";
import { GetUserSubmissions } from "@/services/UserSubmissionsService";
import getUser from "@/utils/userUtils";
import { Box, Text, VStack, HStack, Badge, Spinner, Spacer,Heading } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import NavBar from '@/components/NavBar';


const statusColorMap = {
    "Accepted": "green",
    "Wrong Answer": "red",
    "Time Limit Exceeded": "orange",
    "Compilation Error": "purple",
    "Runtime Error (SIGSEGV)": "red",
    "Runtime Error (SIGXFSZ)": "red",
    "Runtime Error (SIGFPE)": "red",
    "Runtime Error (SIGABRT)": "red",
    "Runtime Error (NZEC)": "red",
    "Runtime Error": "red",
};

export default function UserSubmissionsList() {
    const [submissions, setSubmissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const user = getUser();
    const userId = user?.userId;

    if (!user || !user.userId) {
        return <Text>Utilisateur non connecté</Text>;
    }

    useEffect(() => {
        async function fetchSubmissions() {
            try {
                const data = await GetUserSubmissions(userId);
                const list = Array.isArray(data.submissions) ? data.submissions : [];
                setSubmissions(list);
            } catch (err) {
                console.error("Erreur récupération submissions :", err);
                setError("Impossible de charger les soumissions.");
            } finally {
                setLoading(false);
            }
        }
        if (userId) {
            fetchSubmissions();
        } else {
            setError("Utilisateur non authentifié.");
            setLoading(false);
        }
    }, [userId]);

    if (loading) {
        return (
            <HStack justify="center" py={8}>
                <Spinner size="lg" />
                <Text>Chargement des soumissions...</Text>
            </HStack>
        );
    }

    if (error) {
        return <Text color="red.500">{error}</Text>;
    }

    if (submissions.length === 0) {
        return <Text color={"black.100"}>Aucune soumission trouvée.</Text>;
    }

    const formatDateFR = (iso) =>
        new Date(iso).toLocaleString("fr-FR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
        });



    return (<>
        <NavBar />
        <Heading padding={4} as="h1" size="2xl" marginY={2} textAlign="center" color="teal.600">
            - Liste des soumissions -
        </Heading>
        <VStack spacing={4} align="stretch">
            <h1>Liste des soumissions de {user.displayName}</h1>

            {submissions.map((sub) => (
                <Box
                    mx="auto"
                    marginY={2}
                    key={sub._id}
                    p={4}
                    w={"80%"}
                    borderWidth="1px"
                    borderRadius="lg"
                    boxShadow="xs"
                    shadowColor={"gray.200"}
                    bg="white"
                >
                    <HStack justify="space-between" mb={2}>
                        <Link to={`/challenges/${sub.challengeId}`}>
                            <Text fontWeight="bold" color="blue.500">
                                {sub.challengeTitle}
                            </Text>
                        </Link>
                        <Badge colorPalette={
                            statusColorMap[sub.status]
                        }>
                            {sub.status}
                        </Badge>
                    </HStack>

                    <Text fontSize="m" color={"black"}>
                        Exécuté en : <strong>{sub.executionTime}s</strong> | Mémoire :{' '}
                        <strong>{sub.memoryUsed} KB</strong>
                    </Text>

                    <Text fontSize="m" mt={1} color={"black"}>
                        Score : <strong>{sub.score}</strong>
                    </Text>

                    <Text fontSize="sm" color={"black"} mt={2}>
                        Soumis le : <strong>{formatDateFR(sub.submittedAt)}</strong>
                    </Text>
                </Box>
            ))}
            <Spacer />
        </VStack>
    </>
    );
}


