/** Decode a JWT payload without verifying the signature (client-side only,
 * used purely to schedule auto-logout at expiry — never trust this for
 * authorization decisions, the backend already enforces that). */
export function decodeJwt(token) {
  try {
    const payload = token.split(".")[1];
    const json = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
    return JSON.parse(decodeURIComponent(escape(json)));
  } catch {
    return null;
  }
}

export function getTokenExpiryMs(token) {
  const decoded = decodeJwt(token);
  if (!decoded?.exp) return null;
  return decoded.exp * 1000;
}
