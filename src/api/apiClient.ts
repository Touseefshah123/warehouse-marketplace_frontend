import axios from "axios";

const apiClient = axios.create({
    baseURL: process.env.NEXT_PUBLIC_BASE_URL || "",
    // NOTE: auth is sent as a Bearer token (below). `withCredentials` is kept so
    // cookie-based flows keep working; consolidating onto a single transport is a
    // backend/auth decision tracked separately.
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 20000,
});

// Read the Clerk `__session` cookie directly from the browser. Returns null on the
// server (no `document`) and slices from the first `=` so token values are never
// truncated.
const getSessionToken = (): string | null => {
    if (typeof document === "undefined") return null;
    const cookie = document.cookie
        .split("; ")
        .find((c) => c.startsWith("__session="));
    if (!cookie) return null;
    return cookie.slice("__session=".length) || null;
};

// Attach the token to every request automatically.
apiClient.interceptors.request.use((config) => {
    const token = getSessionToken();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default apiClient;
