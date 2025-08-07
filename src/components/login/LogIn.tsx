import { AuthProvider } from "../../providers/AuthProvider";
import { LogInButton } from "./LogInButton";

export const LogIn = () => {

  return (
    <AuthProvider>
      <LogInButton />
    </AuthProvider>
  )
}