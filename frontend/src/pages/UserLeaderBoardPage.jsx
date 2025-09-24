// src/pages/UserLeaderBoardPage.jsx
import React, { useEffect, useState } from "react";
import NavBar from "@/components/NavBar";
import { Box, Heading, VStack, HStack, Text, Spinner, Icon } from "@chakra-ui/react";
import { FaTrophy } from "react-icons/fa";
import { getLeaderboard } from "@/services/LeaderBoardService";

export default function UserLeaderBoardPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchBoard() {
      try {
        const data = await getLeaderboard();
        setUsers(data.users || []);
      } catch (err) {
        console.error(err);
        setError("Impossible de charger le classement.");
      } finally {
        setLoading(false);
      }
    }
    fetchBoard();
  }, []);

  return (
    <>
      <NavBar />
      <Box maxW="80vw" mx="auto" mt={8} p={6} bg="white" borderRadius="lg" boxShadow="md">
        <Heading padding={4} as="h1" size="2xl" marginY={2} textAlign="center" color="teal.600">
          ~Votre Leaderboard~
        </Heading>

        {loading && (
          <Box textAlign="center" py={10}>
            <Spinner size="xl" />
          </Box>
        )}

        {error && <Text color="red.500">{error}</Text>}

        {!loading && !error && (
          <VStack spacing={4} align="stretch">
            {users.map((user, idx) => (
              <HStack
                key={user._id}
                p={4}
                bg={idx === 0 ? "yellow.50" : "gray.50"}
                borderRadius="md"
                boxShadow="sm"
                mt={4}
              >
                {/* Trophy icon for 1st place */}
                {idx === 0 && (
                  <Icon as={FaTrophy} color="yellow.400" boxSize={6} mr={2} />
                )}

                <Text color="gray.700" fontWeight={idx === 0 ? "bold" : "medium"} flex="1">
                  {idx + 1}. {user.displayName} <Text as="span" color="gray.500">({user.email})</Text>
                </Text>
                <Text color="gray.700"  fontWeight="semibold">{user.totalPoints} pts</Text>
              </HStack>
            ))}
          </VStack>
        )}
      </Box>
    </>
  );
}
