const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";

async function request(path, options = {}) {
  const token = localStorage.getItem("tripnest_token");
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body !== undefined ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {})
    }
  });
  const text = await response.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!response.ok) throw new Error(data?.message || data || `Request failed with ${response.status}`);
  return data;
}

export const api = {
  login: (data) => request("/auth/login", { method: "POST", body: JSON.stringify(data) }),
  register: (data) => request("/auth/register", { method: "POST", body: JSON.stringify(data) }),
  getProfile: () => request("/profile"),
  updateProfile: (data) => request("/profile", { method: "PUT", body: JSON.stringify(data) }),
  getFavorites: () => request("/profile/favorites"),
  addFavorite: (id) => request(`/profile/favorites/${id}`, { method: "POST" }),
  removeFavorite: (id) => request(`/profile/favorites/${id}`, { method: "DELETE" }),
  getTrips: () => request("/trips"),
  getTrip: (id) => request(`/trips/${id}`),
  createTrip: (trip) => request("/trips", { method: "POST", body: JSON.stringify(trip) }),
  getDestinations: () => request("/destinations")
};

export function startGoogleLogin() {
  window.location.href = `${API_BASE_URL.replace(/\/api$/, "")}/oauth2/authorization/google`;
}
