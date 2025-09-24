import React, { use, useEffect, useState } from "react";
import { Dialog, Button, Field, Input, CloseButton } from "@chakra-ui/react";
import CustomFieldset from "../ui/CustomFieldset";
import { login } from "@/services/AuthenticationService";
import { Toaster } from "@/components/ui/toaster";

function Login() {
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState({
    email: "",
    password: ""
  });

  return (
    <>
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <Button colorPalette="teal" size={"sm"} rounded="2xl">Se connecter</Button>
        </Dialog.Trigger>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.CloseTrigger />
            <Dialog.Header>
              <Dialog.Title>Log in your account</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              <CustomFieldset
                fieldContent={[
                  <Field.Root key="email">
                    <Field.Label>Email</Field.Label>
                    <Input
                      type="email"
                      value={user.email}
                      onChange={(e) =>
                        setUser({ ...user, email: e.target.value })
                      }
                    />
                  </Field.Root>,
                  <Field.Root key="password">
                    <Field.Label>Password</Field.Label>
                    <Input
                      type="password"
                      value={user.password}
                      onChange={(e) =>
                        setUser({ ...user, password: e.target.value })
                      }
                    />
                  </Field.Root>
                ]}
              />
            </Dialog.Body>
            <Dialog.Footer>
              <Button
                variant="primary"
                onClick={() => {
                  login({ setLoading, user });
                }}
              >
                Login
              </Button>
              <Dialog.ActionTrigger asChild>
                <Button variant="secondary">Cancel</Button>
              </Dialog.ActionTrigger>
            </Dialog.Footer>
            <Dialog.CloseTrigger asChild>
              <CloseButton />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
        <Toaster />
      </Dialog.Root>
    </>
  );
}

export default Login;
