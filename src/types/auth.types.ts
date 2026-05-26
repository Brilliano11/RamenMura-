export type AuthRole = "STAFF" | "ADMIN";

export type AuthSession = {
  role: AuthRole;
  name: string;
  email: string;
  signedInAt: string;
};
