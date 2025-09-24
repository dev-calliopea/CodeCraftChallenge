import React from "react";
import { Box } from "@chakra-ui/react";
import Editor from "@monaco-editor/react";

export function MonacoEditor({ language, code, onChange, height = "50vh" }) {
  return (
    <Box
      height={height}
      border="1px solid"
      borderColor="gray.200"
      borderRadius="md"
      overflow="hidden"
    >
      <Editor
        height="100%"
        language={language}
        value={code}
        onChange={(val) => onChange(val ?? "")}
        theme="vs-dark"
        options={{
          fontSize: 14,
          minimap: { enabled: false },
        }}
      />
    </Box>
  );
}
