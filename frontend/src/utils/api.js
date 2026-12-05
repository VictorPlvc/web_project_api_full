import Api from "./AroundApi.js";
import { authBaseUrl } from "./auth.js";

export default function createApi(token) {
  return new Api({
    baseUrl: authBaseUrl,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
}
