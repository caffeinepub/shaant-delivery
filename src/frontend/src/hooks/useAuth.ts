import { useInternetIdentity } from "@caffeineai/core-infrastructure";

export function useAuth() {
  const {
    identity,
    loginStatus,
    isInitializing,
    isLoginSuccess,
    login,
    clear,
  } = useInternetIdentity();

  const isAuthenticated =
    isLoginSuccess || (!!identity && loginStatus !== "initializing");
  const isLoading = isInitializing;

  return {
    identity,
    isAuthenticated,
    isLoading,
    loginStatus,
    login,
    logout: clear,
  };
}
