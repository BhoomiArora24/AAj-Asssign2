import { createContext, useContext, useState, useCallback } from "react";

const AuthContext = createContext(null);

export const DEMO_CREDENTIALS = {
  email: "admin@aajscm.com",
  password: "Admin@123",
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem("aaj_user")) || null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const login = useCallback(async (email, password) => {
    setLoading(true);
    setError("");
    // Simulate API delay
    await new Promise((r) => setTimeout(r, 1200));
    if (
      email === DEMO_CREDENTIALS.email &&
      password === DEMO_CREDENTIALS.password
    ) {
      const u = {
        email,
        name: "Bhoomi Arora",
        role: "Developer",
        avatar: "BA",
      };
      setUser(u);
      sessionStorage.setItem("aaj_user", JSON.stringify(u));
      setLoading(false);
      return true;
    }
    setError("Invalid email or password. Try admin@aajscm.com / Admin@123");
    setLoading(false);
    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    sessionStorage.removeItem("aaj_user");
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, loading, error, login, logout, setError }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
