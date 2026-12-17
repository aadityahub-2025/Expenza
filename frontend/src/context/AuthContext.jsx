import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/+$/, "");

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const skipProfileFetch = useRef(false);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    if (token) {
      localStorage.setItem("token", token);
      if (skipProfileFetch.current) {
        skipProfileFetch.current = false;
      } else {
        fetch(`${API_URL}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        })
          .then(async (res) => {
            if (!active) return;
            if (res.ok) {
              setUser(await res.json());
            } else if (res.status === 401) {
              setToken(null);
              setUser(null);
              navigate("/login");
            }
          })
          .catch((err) => {
            if (active) console.error(err);
          });
      }
    } else {
      localStorage.removeItem("token");
      setUser(null);
    }
    return () => {
      active = false;
    };
  }, [navigate, token]);

  const requestJson = async (path, options) => {
    const res = await fetch(`${API_URL}${path}`, options);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const error = new Error(data.message || data.error || "Request failed.");
      error.status = res.status;
      error.retryAfterSeconds = data.retryAfterSeconds;
      throw error;
    }
    return data;
  };

  const sendOtp = async ({ name, email, password, purpose }) =>
    requestJson("/api/auth/send-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, purpose }),
    });

  const verifyLogin = async ({ email, password, otp }) => {
    const data = await requestJson("/api/auth/verify-login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, otp }),
    });
    skipProfileFetch.current = true;
    setToken(data.token);
    setUser(data.user);
  };

  const verifyRegister = async ({ name, email, password, monthly_income, otp }) => {
    const data = await requestJson("/api/auth/verify-register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, monthly_income, otp }),
    });
    skipProfileFetch.current = true;
    setToken(data.token);
    setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    navigate("/", { replace: true });
  };

  const updateProfile = async (monthly_income) => {
    try {
      const res = await fetch(`${API_URL}/api/auth/profile`, {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify({ monthly_income: Number(monthly_income) })
      });
      if (res.ok) {
        const updatedUser = await res.json();
        setUser(updatedUser);
        return true;
      }
      throw new Error("Failed to update profile");
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, token, sendOtp, verifyLogin, verifyRegister, logout, updateProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
