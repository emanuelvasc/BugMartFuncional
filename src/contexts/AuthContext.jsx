import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    if (!email || !password) {
      return { error: "Email e senha são obrigatórios" };
    }

    if (email === "admin@loja.com") {
      const userData = {
        id: 1,
        name: "Admin",
        email,
        role: "admin",
        provider: "email",
      };
      localStorage.setItem("user", JSON.stringify(userData));
      setUser(userData);
      return { data: userData };
    }

    if (email.includes("@") && password.length >= 3) {
      const userName = email.split("@")[0];
      const userData = {
        id: 2,
        name: userName.charAt(0).toUpperCase() + userName.slice(1),
        email,
        role: "user",
        provider: "email",
      };
      localStorage.setItem("user", JSON.stringify(userData));
      setUser(userData);
      return { data: userData };
    }

    return { error: "Email ou senha inválidos" };
  };

  const googleLogin = async () => {
    // Simular janela popup do Google
    return new Promise((resolve) => {
      // Simular um pequeno delay para parecer real
      setTimeout(() => {
        // Dados do usuário do Google
        const googleUser = {
          id: Math.floor(Math.random() * 1000),
          name: "Usuário Google",
          email: "usuario.google@gmail.com",
          role: "user",
          provider: "google",
          avatar:
            "https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp",
        };

        // Salvar no localStorage
        localStorage.setItem("user", JSON.stringify(googleUser));
        setUser(googleUser);

        resolve({ data: googleUser });
      }, 1500);
    });
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, googleLogin, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
