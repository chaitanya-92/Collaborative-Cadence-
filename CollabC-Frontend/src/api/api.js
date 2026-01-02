/**
 * API Client
 * Handles all API requests with automatic fallback to static data
 * when backend is not available or VITE_USE_MOCKS=true
 */
import axios from "axios";
import {
  STATIC_ARTISTS,
  STATIC_BEATS,
  STATIC_LYRICS,
  STATIC_USERS,
  STATIC_FEED,
} from "../constants/staticData";

// Check if we should use mocks (static data)
const USE_MOCKS =
  import.meta.env.VITE_USE_MOCKS === "true" ||
  !import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.MODE === "development";

// Mock API client using static data
const createMockClient = () => {
  return {
    get: async (url) => {
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 300));

      // Parse query parameters
      const urlObj = new URL(url, "http://localhost");
      const query = urlObj.searchParams.get("query") || "";
      const id = urlObj.pathname.split("/").pop();

      // Route matching
      if (url.includes("/artists/top") || url.includes("/artists")) {
        if (id && !isNaN(id)) {
          const artist = STATIC_ARTISTS.find((a) => a.id === parseInt(id));
          return { data: artist || null };
        }
        if (query) {
          const results = STATIC_ARTISTS.filter((a) =>
            a.name.toLowerCase().includes(query.toLowerCase()) ||
            a.genre.toLowerCase().includes(query.toLowerCase())
          );
          return { data: results };
        }
        return { data: STATIC_ARTISTS };
      }

      if (url.includes("/beats")) {
        if (id && !isNaN(id)) {
          const beat = STATIC_BEATS.find((b) => b.id === parseInt(id));
          return { data: beat || null };
        }
        return { data: STATIC_BEATS };
      }

      if (url.includes("/lyrics")) {
        if (id && !isNaN(id)) {
          const lyric = STATIC_LYRICS.find((l) => l.id === parseInt(id));
          return { data: lyric || null };
        }
        return { data: STATIC_LYRICS };
      }

      if (url.includes("/feed")) {
        return { data: STATIC_FEED };
      }

      if (url.includes("/auth/me")) {
        const token = localStorage.getItem("token");
        if (!token) {
          return Promise.reject({ response: { status: 401 } });
        }
        // Find user by token
        const user = STATIC_USERS.find((u) => u.token === token);
        if (user) {
          const { password, ...userWithoutPassword } = user;
          return { data: { user: userWithoutPassword } };
        }
        return Promise.reject({ response: { status: 401 } });
      }

      return { data: [] };
    },

    post: async (url, payload) => {
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Authentication endpoints
      if (url.includes("/auth/login")) {
        const { email, password } = payload;
        const user = STATIC_USERS.find(
          (u) => u.email === email && u.password === password
        );
        if (user) {
          const { password: _, ...userWithoutPassword } = user;
          return {
            data: {
              data: {
                user: userWithoutPassword,
                token: user.token,
              },
            },
          };
        }
        return Promise.reject({
          response: { status: 401, data: { message: "Invalid credentials" } },
        });
      }

      if (url.includes("/auth/signup")) {
        const newUser = {
          id: STATIC_USERS.length + 1,
          ...payload,
          token: `mock_token_${Date.now()}`,
        };
        const { password: _, ...userWithoutPassword } = newUser;
        return {
          data: {
            data: {
              user: userWithoutPassword,
              token: newUser.token,
            },
          },
        };
      }

      // Create endpoints (beats, lyrics, etc.)
      if (url.includes("/beats") || url.includes("/lyrics")) {
        return {
          data: {
            data: {
              ...payload,
              id: Date.now(),
              createdAt: new Date().toISOString(),
            },
          },
        };
      }

      // Default response
      return {
        data: {
          data: {
            ...payload,
            id: Date.now(),
          },
        },
      };
    },

    put: async (url, payload) => {
      await new Promise((resolve) => setTimeout(resolve, 400));
      return {
        data: {
          data: {
            ...payload,
            updatedAt: new Date().toISOString(),
          },
        },
      };
    },

    delete: async (url) => {
      await new Promise((resolve) => setTimeout(resolve, 300));
      return { data: { message: "Deleted successfully" } };
    },
  };
};

// Real Axios client
const createRealClient = () => {
  const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
    headers: {
      "Content-Type": "application/json",
    },
    timeout: 10000,
  });

  // Request interceptor - add auth token
  api.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  // Response interceptor - handle errors
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        // Unauthorized - clear token and redirect to login
        localStorage.removeItem("token");
        if (window.location.pathname !== "/login") {
          window.location.href = "/login";
        }
      }
      console.error("API error:", error.response?.data || error.message);
      return Promise.reject(error);
    }
  );

  return api;
};

// Export the appropriate client
const client = USE_MOCKS ? createMockClient() : createRealClient();

// Log which mode we're using
if (USE_MOCKS) {
  console.log("🔧 Using static data (mock mode). Set VITE_API_BASE_URL to connect to backend.");
}

export default client;
