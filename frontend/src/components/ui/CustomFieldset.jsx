import { Field, Fieldset, Input } from "@chakra-ui/react";

function CustomFieldset({ fieldContent }) {
  return (
    <Fieldset.Root size="lg" maxW="md">
      <Fieldset.Content>
        {fieldContent.map((content, index) => {
          return content;
        })}
      </Fieldset.Content>
    </Fieldset.Root>
  );
}

export default CustomFieldset;
