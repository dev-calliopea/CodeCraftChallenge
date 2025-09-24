import React, { useEffect, useState } from "react";
import { challengesService } from "@/services/ChallengesService";
import { Box, Heading, Stack, Spinner, Text } from "@chakra-ui/react";
import NavBar from "@/components/NavBar";

function Challenges({ is404 = false }) {
  const [challenges, setChallenges] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (is404) {
      window.location.href = '/';
    }
    const callChallenges = async () => {
      await challengesService({ setLoading, setChallenges });
    };
    if (challenges === null) {
      callChallenges();
    }
  }, [challenges]);

  return (
    <>
      <NavBar />
      <Box
        w="80%"
        mx="auto"
        mt={8}
        p={6}
        bg="gray.50"
        borderRadius="lg"
        shadow={"xs"}
      >
        <Heading as="h1" size="2xl" mb={6} textAlign="center" color="teal.600">
          Challenges
        </Heading>
        {loading && (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            minH="100px"
          >
            <Spinner size="lg" color="teal.500" />
          </Box>
        )}
        {!loading && challenges && (
          <Stack spacing={4}>
            {challenges.map((challenge) => (
              <Box
                margin={2}
                as="a"
                href={`/challenges/${challenge._id}`}
                key={challenge._id}
                bg="white"
                p={4}
                borderRadius="md"
                boxShadow="xs"
                _hover={{
                  boxShadow: "md",
                  bg: "teal.50",
                  textDecoration: "none",
                }}
                transition="all 0.2s"
                display="block"
                cursor="pointer"
              >
                <Text
                  color="teal.700"
                  fontWeight="semibold"
                  fontSize="lg"
                  _hover={{ textDecoration: "underline", color: "teal.900" }}
                >
                  {challenge.title}
                </Text>
                <Text fontSize="sm" color="gray.600" mt={1}>
                  {challenge.description}
                </Text>
              </Box>
            ))}
          </Stack>
        )}
        {!loading && !challenges && (
          <Text color="gray.500" textAlign="center">
            No challenges available.
          </Text>
        )}
      </Box>
    </>
  );
}

export default Challenges;
