import type { usernameRequestPasswordReset } from ".";

export const usernameRequestPasswordResetClient = () => {
  return {
    id: "username-request-password-reset",
    $InferServerPlugin: {} as ReturnType<typeof usernameRequestPasswordReset>,
  };
};
