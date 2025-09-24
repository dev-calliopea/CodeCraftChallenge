import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { challengeService } from "@/services/ChallengesService";
import { Box, Flex, Heading, Text, Code, Spinner, Spacer } from "@chakra-ui/react";
import Editor from "@/components/Editor";
import NavBar from "@/components/NavBar";

export default function Challenge() {
  const [loading, setLoading] = useState(false);
  const { challengeId } = useParams();
  const [challenge, setChallenge] = useState(false);

  useEffect(() => {
    const callChallenge = async () => {
      await challengeService({ setLoading, challengeId, setChallenge });
    };
    if (challenge === false) {
      callChallenge();
    }
  }, [challengeId, challenge]);

  if (!challenge) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="200px">
        <Spinner size="xl" colorScheme="blue" />
      </Box>
    );
  }

  return (
    <>
      <NavBar />
      <Flex
        maxW="90vw"
        mx="auto"
        mt={8}
        p={6}
        borderWidth={1}
        borderRadius="lg"
        boxShadow="md"
        bg="white"
        align="flex-start"
      >
        {/* Colonne de gauche : infos du challenge */}
        <Box flex="0 0 30%" pr={6}>
          <Heading size="xl" color="blue.600" fontWeight="bold" mb={4}>
            Challenge : {challenge.title}
          </Heading>
          <Spacer />

          <Text mb={3} color="gray.700" fontSize="lg" fontWeight="bold" >
            Description :
          </Text>

          <Text mb={3} color="gray.600" fontSize="md" fontWeight="semibold" >
            {challenge.description}
          </Text>

          <Text mb={3} color="gray.700" fontSize="lg" fontWeight="bold">
            Input Format :
          </Text>

          <Text mb={3} color="gray.600" fontSize="md" fontWeight="semibold" >
            {challenge.input_format}
          </Text>

          <Text mb={3} color="gray.700" fontSize="lg" fontWeight="bold">
            Output Format :
          </Text>

          <Text mb={3} color="gray.600" fontSize="md" fontWeight="semibold" >
            {challenge.output_format}
          </Text>

          <Box mb={3} color="gray.700" fontSize="lg" fontWeight="bold">
            Example :
            <Box ml={4} mt={1}>
              <Text color="gray.600" fontSize="md" fontWeight="semibold" marginY={2} >Input : </Text>
              <Code display="block" p={2} mb={2} bg="gray.50" color="gray.700">
                {challenge.example_input}
              </Code>
              <Text color="gray.600" fontSize="md" fontWeight="semibold" marginY={2} >Output : </Text>
              <Code display="block" p={2} bg="green.50" color="gray.700">
                {challenge.example_output}
              </Code>
            </Box>
          </Box>
        </Box>

        {/* Colonne de droite : résultats + éditeur */}
        <Box flex={1} pl={6} borderLeft="1px solid" borderColor="gray.200">
          {/* Résultats */}
          <Editor challengeId={challengeId} />
        </Box>
      </Flex>
    </>
  );
}
