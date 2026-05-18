import { createContext, useContext, useEffect, useState } from "react";
import { api, getApiErrorMessage } from "../api/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("clinic_user");
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState(
    () => localStorage.getItem("clinic_token") || "",
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (token) {
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      localStorage.setItem("clinic_token", token);
    } else {
      delete api.defaults.headers.common["Authorization"];
      localStorage.removeItem("clinic_token");
    }

    if (user) {
      localStorage.setItem("clinic_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("clinic_user");
    }
  }, [token, user]);

  const register = async (data) => {
    setLoading(true);
    setError("");
    try {
      const response = await api.post("/auth/register", data);
      setUser(response.data.user);
      setToken(response.data.token);
      return true;
    } catch (err) {
      setError(getApiErrorMessage(err, "Registration failed"));
      return false;
    } finally {
      setLoading(false);
    }
  };

  const login = async (data) => {
    setLoading(true);
    setError("");
    try {
      const response = await api.post("/auth/login", data);
      setUser(response.data.user);
      setToken(response.data.token);
      return true;
    } catch (err) {
      setError(getApiErrorMessage(err, "Login failed"));
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken("");
    setError("");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        error,
        login,
        register,
        logout,
        setError,
        api,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
