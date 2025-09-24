import React, { useState } from "react";
import {
  Box,
  VStack,
  Button,
  createListCollection,
} from "@chakra-ui/react";
import { Toaster } from "@/components/ui/toaster";
import { MonacoEditor } from "@/components/MonacoEditor";
import { HandleCodeSubmit } from "@/services/HandleCodeSubmitService";
import { LangageSelector } from "@/components/LangageSelector";
import { ExecutionResultDisplay } from "@/components/ExecutionResultDisplay";

export default function Editor({ challengeId }) {
  const [language, setLanguage] = useState({ value: "python", id: 71 });
  const [code, setCode] = useState("// Écris ton code ici");
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState({});

  const langages = createListCollection({
    items: [
      { label: "Python (3.8.1)", value: "python", id: 71 },
      { label: "JavaScript (Node.js 12.14.0)", value: "javascript", id: 63 },
    ],
  });

  return (<>
    <VStack spacing={4} align="stretch">
      {/* Bloc résultat */}
      {output && <ExecutionResultDisplay output={output} />}

      {/* Sélecteur + bouton à côté */}
      <Box display="flex" alignItems="center">
        <LangageSelector langages={langages} setLanguage={setLanguage} />
        <Button
          ml={4}
          colorPalette="green"
          size="md"
          onClick={() =>
            HandleCodeSubmit({ code, language, setLoading, setOutput, challengeId })
          }
          isLoading={loading}
        >
          RUN
        </Button>
      </Box>

      {/* Éditeur Monaco */}
      <Box flex="1" border="1px solid" borderColor="gray.200" borderRadius="md" overflow="hidden">
        <MonacoEditor
          language={language.value}
          code={code}
          onChange={setCode}
          height="400px"
        />
      </Box>

      <Toaster />
    </VStack>
    
      </>
  );
}
