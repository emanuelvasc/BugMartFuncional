import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import Sidebar from "./components/sidebar";
import Header from "./components/Header"; // 🔴 IMPORTAR O HEADER
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Produtos from "./pages/Produtos";
import Perfil from "./pages/Perfil";
import Carrinho from "./pages/Carrinho";
import Pedidos from "./pages/Pedidos";
import Configuracoes from "./pages/Configuracoes";
import Suporte from "./pages/Suporte";
import Sobre from "./pages/Sobre";

function AppContent() {
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  useEffect(() => {
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="loading-spinner"></div>
        <p className="ml-3">Carregando sistema...</p>
      </div>
    );
  }

  return (
    <div className="flex">
      {!isLoginPage && <Sidebar />}
      {!isLoginPage && <Header />} {/* 🔴 ADICIONAR O HEADER */}
      <div className={`flex-1 ${!isLoginPage ? "ml-64" : ""}`}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Produtos />
              </ProtectedRoute>
            }
          />
          <Route
            path="/produtos"
            element={
              <ProtectedRoute>
                <Produtos />
              </ProtectedRoute>
            }
          />
          <Route
            path="/perfil"
            element={
              <ProtectedRoute>
                <Perfil />
              </ProtectedRoute>
            }
          />
          <Route
            path="/carrinho"
            element={
              <ProtectedRoute>
                <Carrinho />
              </ProtectedRoute>
            }
          />
          <Route
            path="/pedidos"
            element={
              <ProtectedRoute>
                <Pedidos />
              </ProtectedRoute>
            }
          />
          <Route
            path="/configuracoes"
            element={
              <ProtectedRoute>
                <Configuracoes />
              </ProtectedRoute>
            }
          />
          <Route
            path="/suporte"
            element={
              <ProtectedRoute>
                <Suporte />
              </ProtectedRoute>
            }
          />
          <Route
            path="/sobre"
            element={
              <ProtectedRoute>
                <Sobre />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
