import React from "react";
import { Box, Text, Code, Flex, Icon } from "@chakra-ui/react";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaClock,
  FaBug,
  FaQuestionCircle,
  FaTools,
} from "react-icons/fa";

const statusIconMap = {
  "Accepted": { icon: FaCheckCircle, color: "green.500", message: "Réponse correcte !" },
  "Wrong Answer": { icon: FaTimesCircle, color: "red.500", message: "Mauvaise réponse, réessaie !" },
  "Time Limit Exceeded": { icon: FaClock, color: "orange.400", message: "Temps d'exécution dépassé" },
  "Compilation Error": { icon: FaTools, color: "purple.500", message: "Erreur de compilation" },
  "Runtime Error (SIGSEGV)": { icon: FaBug, color: "red.600", message: "Erreur de segmentation" },
  "Runtime Error (SIGXFSZ)": { icon: FaBug, color: "red.600", message: "Fichier trop volumineux" },
  "Runtime Error (SIGFPE)": { icon: FaBug, color: "red.600", message: "Erreur arithmétique (division par zéro ?)" },
  "Runtime Error (SIGABRT)": { icon: FaBug, color: "red.600", message: "Abandon d'exécution" },
  "Runtime Error (NZEC)": { icon: FaBug, color: "red.600", message: "Erreur d'exécution (NZEC)" },
  "Runtime Error": { icon: FaBug, color: "red.600", message: "Erreur d'exécution !" },
};

export const ExecutionResultDisplay = ({ output }) => {
  const status = output?.overallStatus;
  const statusInfo = statusIconMap[status] || {
    icon: FaQuestionCircle,
    color: "gray.400",
    message: "En attente d'une réponse...",
  };

  return (
    <Box
      mt={4}
      mb={4}
      p={5}
      bg="white"
      borderRadius="md"
      boxShadow="xs"
      color="gray.800"
    >
      <Text fontSize="xl" fontWeight="bold" mb={3}>
        Résultats :
      </Text>

      {/* Message principal avec icône */}
      <Flex align="center" mb={3}>
        <Icon as={statusInfo.icon} color={statusInfo.color} boxSize={6} mr={3} />
        <Text fontSize="lg" fontWeight="semibold" color={statusInfo.color}>
          {statusInfo.message}
        </Text>
      </Flex>

      {/* Statut global */}
      {status && (
        <Text fontSize="sm" color="gray.600" mb={3}>
          Statut global : <b>{status}</b>
        </Text>
      )}

      {/* Erreur générale (si présente) */}
      {output?.judge0Error && (
        <Box mt={4} bg="red.100" p={3} borderRadius="md">
          <Text fontSize="sm" color="red.600" fontWeight="bold">
            Erreur : {atob(output.judge0Error)}
          </Text>
        </Box>
      )}
    </Box>
  );
};
