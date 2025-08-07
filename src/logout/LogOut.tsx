import { AuthProvider } from "../providers/AuthProvider";
import { LogOutButton } from "./LogOutButton";

export const LogOut = () => {
  return (
    <AuthProvider>
      <LogOutButton />
    </AuthProvider>
  )
}