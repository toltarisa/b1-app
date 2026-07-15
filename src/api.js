// In dev, Vite proxies "/api" to the local backend (see vite.config.js).
// In production (e.g. GitHub Pages) there's no proxy, so the deployed
// backend's absolute URL must be supplied at build time.
const BASE = `${import.meta.env.VITE_API_URL || ""}/api`;

// Scopes progress to this browser so two people (or devices) sharing the
// deployed link don't overwrite each other's saved answers.
const DEVICE_ID_KEY = "b1-device-id";

function getDeviceId() {
  let id = localStorage.getItem(DEVICE_ID_KEY);
  if (!id) {
    id = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    localStorage.setItem(DEVICE_ID_KEY, id);
  }
  return id;
}

async function request(path, options) {
  const res = await fetch(BASE + path, {
    ...options,
    headers: { ...options?.headers, "X-Device-Id": getDeviceId() },
  });
  if (!res.ok) throw new Error(`${options?.method || "GET"} ${path} failed: ${res.status}`);
  return res.json();
}

function toQuery(params) {
  const usp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== "") usp.set(k, String(v));
  }
  const s = usp.toString();
  return s ? `?${s}` : "";
}

export const getTopics = ({ tier, page = 1, pageSize = 5 } = {}) =>
  request(`/topics${toQuery({ tier, page, page_size: pageSize })}`);

export const getTopicsStats = () => request("/topics/stats");

export const getTopic = (id) => request(`/topics/${encodeURIComponent(id)}`);

export const getWords = ({ level, wortart, q, page = 1, pageSize = 80 } = {}) =>
  request(`/words${toQuery({ level, wortart, q, page, page_size: pageSize })}`);

export const getWordsStats = () => request("/words/stats");

export const getProgress = () => request("/progress");

export const putProgress = (topicId, exerciseIndex, correct) =>
  request(`/progress/${encodeURIComponent(topicId)}/${exerciseIndex}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ correct }),
  });

export const deleteProgress = () => request("/progress", { method: "DELETE" });
