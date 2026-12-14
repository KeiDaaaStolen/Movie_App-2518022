import { baseUrl, apiToken } from "./config.js";

const options = {
  method: "GET",
  headers: { accept: "application/json", Authorization: `Bearer ${apiToken}` },
};

async function request(endpoint) {
  const response = await fetch(`${baseUrl}${endpoint}`, options);
  if (!response.ok) throw new Error(`Gagal mengambil data (status ${response.status})`);
  return response.json();
}

const api = {
  nowPlaying: () => request("/movie/now_playing"),
  topRated: () => request("/movie/top_rated"),
  search: (query) => request(`/search/movie?query=${encodeURIComponent(query)}`),
  detail: (id) => request(`/movie/${encodeURIComponent(id)}`),
};

export default api;