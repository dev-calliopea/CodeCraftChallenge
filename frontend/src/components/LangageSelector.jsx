"use client";

import { Select, Portal } from "@chakra-ui/react";

export function LangageSelector({ langages, setLanguage }) {
    return (
        <Select.Root
            collection={langages}
            color={"teal.800"}
            size="sm"
            width="100%"
            fontWeight="semibold" 
            onValueChange={(e) => {
                setLanguage({ id: e.items[0].id, value: e.items[0].value });
            }}
            defaultValue={[langages.items[0].value]}
        >
            <Select.HiddenSelect />
            <Select.Control>
                <Select.Trigger>
                    <Select.ValueText placeholder="Selectionnez un langage" />
                </Select.Trigger>
                <Select.IndicatorGroup>
                    <Select.Indicator />
                </Select.IndicatorGroup>
            </Select.Control>
            <Portal>
                <Select.Positioner>
                    <Select.Content>
                        {langages.items.map((langage) => (
                            <Select.Item item={langage} key={langage.value}>
                                {langage.label}
                                <Select.ItemIndicator />
                            </Select.Item>
                        ))}
                    </Select.Content>
                </Select.Positioner>
            </Portal>
        </Select.Root>
    );
}
