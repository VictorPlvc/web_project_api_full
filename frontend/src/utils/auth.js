export const authBaseUrl = import.meta.env.VITE_API_URL
  || "http://localhost:3001";

async function request(path, options) {
  const response = await fetch(`${authBaseUrl}${path}`, options);

  if (!response.ok) {
    throw Object.assign(new Error(`Error ${response.status}`), { status: response.status });
  }

  return response.json();
}

function sendCredentials(path, { email, password }) {
  return request(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
}

export const register = (credentials) => sendCredentials("/signup", credentials);
export const authorize = (credentials) => sendCredentials("/signin", credentials);

export async function checkToken(token, signal) {
  const result = await request("/users/me", {
    headers: { Authorization: `Bearer ${token}` },
    signal,
  });
  const user = result.data ?? result;
  if (typeof user.email !== "string" || !user.email) {
    throw new Error("La API no devolvió el correo del usuario.");
  }
  return user;
}
