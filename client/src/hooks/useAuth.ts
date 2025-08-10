import { useState, useEffect } from "react";

export interface AdminUser {
  id: string;
  username: string;
  isAdmin: boolean;
}

export function useAuth() {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if admin is logged in from localStorage
    const adminSession = localStorage.getItem("adminSession");
    if (adminSession) {
      try {
        const userData = JSON.parse(adminSession);
        setUser(userData);
      } catch (error) {
        console.error("Invalid admin session data");
        localStorage.removeItem("adminSession");
      }
    }
    setIsLoading(false);
  }, []);

  const login = (username: string, password: string): boolean => {
    // Simple admin authentication
    if (username === "admin" && password === "admin123") {
      const adminUser: AdminUser = {
        id: "admin",
        username: "admin",
        isAdmin: true,
      };
      setUser(adminUser);
      localStorage.setItem("adminSession", JSON.stringify(adminUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("adminSession");
  };

  return {
    user,
    isAdmin: user?.isAdmin || false,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
  };
}