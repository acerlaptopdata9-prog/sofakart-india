import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";

export function useAuth() {
  const {
    login,
    clear,
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    loginStatus,
    identity,
  } = useInternetIdentity();
  const queryClient = useQueryClient();

  const handleLogin = () => {
    login();
  };

  const handleLogout = () => {
    clear();
    queryClient.clear();
  };

  const principalId = identity?.getPrincipal()?.toString() ?? null;

  // Simple admin check — in production this would check a backend role
  // For now, expose the identity so pages can do role checks
  const isAdmin = false; // Will be overridden by backend role check in pages

  return {
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    loginStatus,
    identity,
    principalId,
    isAdmin,
    login: handleLogin,
    logout: handleLogout,
  };
}
