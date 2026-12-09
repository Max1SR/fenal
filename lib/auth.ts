export const AUTH_COOKIE_NAME = "fenal_admin_session";
export const AUTH_SESSION_VALUE = "authenticated_fenal_admin";

export function getAdminCredentials() {
  return {
    email: process.env.ADMIN_EMAIL || "admin@fenal.mx",
    password: process.env.ADMIN_PASSWORD || "fenal2025",
  };
}

export function validateAdminCredentials(
  email: string,
  password: string
): boolean {
  const expected = getAdminCredentials();
  return (
    email.trim().toLowerCase() === expected.email.toLowerCase() &&
    password === expected.password
  );
}
