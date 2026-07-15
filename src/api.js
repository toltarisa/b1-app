// In dev, Vite proxies "/api" to the local backend (see vite.config.js).
// In production (e.g. GitHub Pages) there's no proxy, so the deployed
// backend's absolute URL must be supplied at build time.
const BASE = `${import.meta.env.VITE_API_URL || ""}/api`;

async function request(path, options) {
  const res = await fetch(BASE + path, options);
  if (!res.ok) throw new Error(`${options?.method || "GET"} ${path} failed: ${res.status}`);
  return res.json();
}

export const getTopics = () => request("/topics");

export const getWords = () => request("/words");

export const getProgress = () => request("/progress");

export const putProgress = (topicId, exerciseIndex, correct) =>
  request(`/progress/${encodeURIComponent(topicId)}/${exerciseIndex}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ correct }),
  });

export const deleteProgress = () => request("/progress", { method: "DELETE" });
