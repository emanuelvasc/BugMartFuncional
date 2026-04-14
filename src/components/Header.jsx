import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Header() {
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
    // Carregar contador inicial
    atualizarContador();

    // Escutar evento de atualização do carrinho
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

  return (
    <div className="fixed top-0 right-0 z-50 flex items-center gap-3 p-4">
      {/* Botão Home (Casinha) */}
      <button
        onClick={() => navigate("/")}
        className="bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-105"
        title="Página Inicial"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
          />
        </svg>
      </button>

      {/* Botão Carrinho */}
      <button
        onClick={() => navigate("/carrinho")}
        className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-105 relative"
        title="Meu Carrinho"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6M17 13l1.5 6M9 21h6M6 21h.01M18 21h.01"
          />
        </svg>

        {/* Badge com quantidade do carrinho */}
        {carrinhoCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
            {carrinhoCount > 99 ? "99+" : carrinhoCount}
          </span>
        )}
      </button>
    </div>
  );
}

export default Header;
