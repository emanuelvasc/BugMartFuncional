import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function Sidebar() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [carrinhoCount, setCarrinhoCount] = useState(0);

  // Função para atualizar contador do carrinho
  const atualizarContador = () => {
    const carrinho = JSON.parse(localStorage.getItem("carrinho") || "[]");
    const totalItens = carrinho.reduce(
      (total, item) => total + item.quantidade,
      0,
    );
    setCarrinhoCount(totalItens);
  };

  useEffect(() => {
    atualizarContador();
    const handleCarrinhoAtualizado = () => {
      atualizarContador();
    };
    window.addEventListener("carrinhoAtualizado", handleCarrinhoAtualizado);
    return () => {
      window.removeEventListener(
        "carrinhoAtualizado",
        handleCarrinhoAtualizado,
      );
    };
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="bg-blue-900 text-white w-64 min-h-screen fixed left-0 top-0 overflow-y-auto">
      {/* Ícone de Perfil - Canto superior esquerdo, mais alto */}
      <button
        onClick={() => navigate("/perfil")}
        className="absolute top-2 left-4 bg-gray-700 hover:bg-gray-600 text-white p-2 rounded-full transition-colors z-10"
        title="Meu Perfil"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
      </button>

      <div className="p-4 text-center border-b border-gray-700">
        <h2 className="text-2xl font-bold text-white">BugMart</h2>
        <p className="text-sm text-white mt-1">
          Bem vindo, {user?.name || "Usuário"}!
        </p>
      </div>

      <nav className="mt-4">
        <Link
          to="/produtos"
          className="flex items-center gap-3 py-3 px-4 hover:bg-gray-700 transition-colors text-white"
        >
          <span className="text-xl"></span>
          <span>Produtos</span>
        </Link>

        <Link
          to="/carrinho"
          className="flex items-center gap-3 py-3 px-4 hover:bg-gray-700 transition-colors text-white"
        >
          <span className="text-xl"></span>
          <span>Meu Carrinho</span>
          <span className="ml-auto bg-red-500 text-white text-xs px-2 py-1 rounded-full">
            {carrinhoCount}
          </span>
        </Link>

        <Link
          to="/pedidos"
          className="flex items-center gap-3 py-3 px-4 hover:bg-gray-700 transition-colors text-white"
        >
          <span className="text-xl"></span>
          <span>Meus Pedidos</span>
        </Link>

        <Link
          to="/perfil"
          className="flex items-center gap-3 py-3 px-4 hover:bg-gray-700 transition-colors text-white"
        >
          <span className="text-xl"></span>
          <span>Meu Perfil</span>
        </Link>

        <Link
          to="/suporte"
          className="flex items-center gap-3 py-3 px-4 hover:bg-gray-700 transition-colors text-white"
        >
          <span className="text-xl"></span>
          <span>Suporte</span>
        </Link>

        <Link
          to="/sobre"
          className="flex items-center gap-3 py-3 px-4 hover:bg-gray-700 transition-colors text-white"
        >
          <span className="text-xl"></span>
          <span>Sobre Nós</span>
        </Link>

        <Link
          to="/configuracoes"
          className="flex items-center gap-3 py-3 px-4 hover:bg-gray-700 transition-colors text-white"
        >
          <span className="text-xl"></span>
          <span>Configurações</span>
        </Link>

        <div className="border-t border-gray-700 my-4"></div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full text-left py-3 px-4 hover:bg-red-600 transition-colors text-red-400 hover:text-white"
        >
          <span className="text-xl"></span>
          <span>Sair</span>
        </button>
      </nav>

      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gray-900 text-center text-xs">
        <p className="text-white">Versão 2.0.0</p>
        <p className="text-white mt-1">© 2026 BugMart</p>
      </div>
    </div>
  );
}

export default Sidebar;
