import React, { use, useEffect, useState } from "react";
import { Dialog, Button, Field, Input, CloseButton } from "@chakra-ui/react";
import CustomFieldset from "../ui/CustomFieldset";
import { register } from "@/services/AuthenticationService";
import { Toaster } from "@/components/ui/toaster";

function Register() {
  const [loading, setLoading] = useState(false);
  const [isDisabled, setIsDisabled] = useState(true);
  const [user, setUser] = useState({
    email: "",
    password: "",
    displayName: "",
  });
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    if (user.email && user.password && user.displayName && confirmPassword) {
      if (user.password === confirmPassword) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailRegex.test(user.email)) {
          setIsDisabled(false);
        } else {
          setIsDisabled(true);
        }
      } else {
        setIsDisabled(true);
      }
    } else {
        setIsDisabled(true);
    }
  }, [user, confirmPassword]);

  return (
    <>
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <Button colorPalette="teal" size={"sm"} rounded="2xl">S'enregistrer</Button>
        </Dialog.Trigger>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.CloseTrigger />
            <Dialog.Header>
              <Dialog.Title>Create your account</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              <CustomFieldset
                fieldContent={[
                  <Field.Root key="displayName">
                    <Field.Label>Display Name</Field.Label>
                    <Input
                      type="displayName"
                      value={user.displayName}
                      onChange={(e) =>
                        setUser({ ...user, displayName: e.target.value })
                      }
                    />
                  </Field.Root>,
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
                  </Field.Root>,
                  <Field.Root key="confirmPassword">
                    <Field.Label>Confirm Password</Field.Label>
                    <Input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                  </Field.Root>,
                ]}
              />
            </Dialog.Body>
            <Dialog.Footer>
              <Button
                variant="primary"
                disabled={isDisabled}
                onClick={() => {
                  register({ setLoading, user });
                }}
              >
                Submit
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

export default Register;
