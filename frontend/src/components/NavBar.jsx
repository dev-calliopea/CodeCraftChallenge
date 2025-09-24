import React, { useEffect, useState } from "react";
import { logout } from "@/services/AuthenticationService";
import { Link } from "react-router-dom";
import {
    Flex,
    Box,
    Text,
    Button,
    Spacer,
    Image,
    Portal,
    Menu,
} from "@chakra-ui/react";
import { FaBars, FaHome } from "react-icons/fa";
import Register from "./modal/Register";
import Login from "./modal/Login";
import logo from "@/assets/logo.png";

export default function NavBar() {
    const [isConnected, setIsConnected] = useState(false);
    const [user, setUser] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token === null) {
            localStorage.setItem("token", "false");
        } else if (token === "false") {
            setIsConnected(false);
        } else {
            setIsConnected(true);
            const tmpUser = JSON.parse(localStorage.getItem("user"));
            if (tmpUser) {
                setUser(tmpUser);
            }
        }
    }, []);

    const isHomepage = window.location.pathname === "/";

    return (
        <Flex
            as="nav"
            position="sticky"
            top="0"
            w="100%"
            h="52px"
            bg="gray.100"
            shadow={"xs"}
            borderColor="gray.200"
            align="center"
            px={3}
            zIndex="1000"
        >
            {/* Logo */}
            <Box
                as="a"
                href="/"
            >
                <Image
                    src={logo}
                    alt="Logo"
                    boxSize="60px"
                    objectFit="contain"
                />
            </Box>

            <Spacer />

            {/* DisplayName centré */}
            {isConnected && user?.displayName && (
                <Text
                    fontSize="lg"
                    fontWeight="bold"
                    textAlign="center"
                    color={"black"}
                >
                    {user.displayName}
                </Text>
            )}

            <Spacer />

            {!isConnected && (
                <>
                    <Box px={2} py={1} color={"teal"}>
                        <Register />
                    </Box>
                    <Box px={2} py={1} color={"teal"}>
                        <Login />
                    </Box>
                </>
            )}

            {/* Menu Hamburger */}
            {isConnected && (
                <>
                    <Menu.Root>
                        <Menu.Trigger asChild>
                            <Button variant="outline" size="sm" color={"teal"}>
                                <FaBars />
                            </Button>
                        </Menu.Trigger>
                        <Portal>
                            <Menu.Positioner>
                                <Menu.Content>
                                    {isConnected ? (
                                        <>
                                            {!isHomepage && (
                                                <Menu.Item
                                                    as={Link}
                                                    to="/"
                                                    value="Accueil"
                                                >
                                                    <FaHome
                                                        style={{
                                                            marginRight: "8px",
                                                        }}
                                                    />
                                                    Accueil
                                                </Menu.Item>
                                            )}
                                            {isConnected && (
                                                <Menu.Item
                                                    as={Link}
                                                    to="/challenges"
                                                    value="Challenges"
                                                >
                                                    Challenges
                                                </Menu.Item>

                                            )}

                                            <Menu.Item
                                                as={Link}
                                                to="/submissions"
                                                value="Submissions"
                                            >
                                                Liste de soumissions
                                            </Menu.Item>
                                            <Menu.Item
                                                onClick={() => logout()}
                                                value="logout"
                                                color="red.600"
                                                _hover={{
                                                    bg: "red.50",
                                                    color: "red.600",
                                                }}
                                            >
                                                Se déconnecter
                                            </Menu.Item>
                                        </>
                                    ) : (
                                        <Menu.Item></Menu.Item>
                                    )}
                                </Menu.Content>
                            </Menu.Positioner>
                        </Portal>
                    </Menu.Root>
                </>
            )}
        </Flex>
    );
}
{
    /* <Register />
          <Login /> */
}
