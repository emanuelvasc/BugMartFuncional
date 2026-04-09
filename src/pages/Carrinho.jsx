import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Carrinho() {
  const [carrinho, setCarrinho] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cupom, setCupom] = useState("");
  const [desconto, setDesconto] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem("carrinho");
    if (stored) {
      setCarrinho(JSON.parse(stored));
    } else {
      setCarrinho([]);
    }
    setLoading(false);
  }, []);

  const atualizarQuantidade = (id, quantidade) => {
    if (quantidade < 1) {
      removerItem(id);
      return;
    }

    const novoCarrinho = carrinho.map((item) =>
      item.id === id ? { ...item, quantidade: parseInt(quantidade) } : item,
    );
    setCarrinho(novoCarrinho);
    localStorage.setItem("carrinho", JSON.stringify(novoCarrinho));
  };

  const removerItem = (id) => {
    if (window.confirm("Deseja remover este item do carrinho?")) {
      const novoCarrinho = carrinho.filter((item) => item.id !== id);
      setCarrinho(novoCarrinho);
      localStorage.setItem("carrinho", JSON.stringify(novoCarrinho));
    }
  };

  const aplicarCupom = () => {
    if (cupom.toUpperCase() === "BUG10") {
      setDesconto(10);
      alert("Cupom aplicado! 10% de desconto");
    } else if (cupom.toUpperCase() === "BUG20") {
      setDesconto(20);
      alert("Cupom aplicado! 20% de desconto");
    } else {
      alert("Cupom inválido");
      setDesconto(0);
    }
  };

  const calcularTotal = () => {
    const subtotal = carrinho.reduce((total, item) => {
      return total + item.preco * item.quantidade;
    }, 0);
    return subtotal - (subtotal * desconto) / 100;
  };

  const finalizarCompra = () => {
    if (carrinho.length === 0) {
      alert("Carrinho vazio");
      return;
    }

    // Salvar pedido
    const pedidos = JSON.parse(localStorage.getItem("pedidos") || "[]");
    const novoPedido = {
      id: Date.now(),
      data: new Date().toISOString().split("T")[0],
      total: calcularTotal(),
      status: "pending",
      itens: carrinho.map((item) => item.nome),
    };
    pedidos.push(novoPedido);
    localStorage.setItem("pedidos", JSON.stringify(pedidos));

    // Limpar carrinho
    localStorage.removeItem("carrinho");
    setCarrinho([]);
    setDesconto(0);
    setCupom("");

    alert("Compra finalizada com sucesso!");
    navigate("/pedidos");
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="loading-spinner"></div>
        <p>Carregando carrinho...</p>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Carrinho de Compras</h1>

      {carrinho.length === 0 ? (
        <div className="bg-white p-8 rounded shadow text-center">
          <p className="text-gray-500">Seu carrinho está vazio</p>
          <button
            onClick={() => navigate("/produtos")}
            className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
          >
            Continuar Comprando
          </button>
        </div>
      ) : (
        <>
          <div className="bg-white rounded shadow overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-200">
                <tr>
                  <th className="p-3">Produto</th>
                  <th className="p-3">Preço</th>
                  <th className="p-3">Quantidade</th>
                  <th className="p-3">Subtotal</th>
                  <th className="p-3">Ações</th>
                </tr>
              </thead>
              <tbody>
                {carrinho.map((item) => {
                  const subtotal = item.preco * item.quantidade;
                  return (
                    <tr key={item.id} className="border-b">
                      <td className="p-3">{item.nome}</td>
                      <td className="p-3">R$ {item.preco.toFixed(2)}</td>
                      <td className="p-3">
                        <input
                          type="number"
                          value={item.quantidade}
                          onChange={(e) =>
                            atualizarQuantidade(item.id, e.target.value)
                          }
                          className="w-20 p-1 border rounded text-center"
                          min="1"
                        />
                      </td>
                      <td className="p-3">R$ {subtotal.toFixed(2)}</td>
                      <td className="p-3">
                        <button
                          onClick={() => removerItem(item.id)}
                          className="bg-red-500 text-white px-2 py-1 rounded text-sm"
                        >
                          Remover
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-6 bg-white p-6 rounded shadow">
            <h3 className="font-bold mb-2">Cupom de Desconto</h3>
            <div className="flex gap-2">
              <input
                type="text"
                value={cupom}
                onChange={(e) => setCupom(e.target.value)}
                placeholder="Digite seu cupom (BUG10 ou BUG20)"
                className="flex-1 p-2 border rounded"
              />
              <button
                onClick={aplicarCupom}
                className="bg-gray-500 text-white px-4 py-2 rounded"
              >
                Aplicar
              </button>
            </div>
            {desconto > 0 && (
              <p className="text-green-600 mt-2">
                Desconto de {desconto}% aplicado!
              </p>
            )}
          </div>

          <div className="mt-6 bg-white p-6 rounded shadow">
            <h3 className="font-bold mb-4">Resumo do Pedido</h3>
            <div className="flex justify-between font-bold text-lg border-t pt-2">
              <span>Total:</span>
              <span>R$ {calcularTotal().toFixed(2)}</span>
            </div>
            <button
              onClick={finalizarCompra}
              className="w-full bg-green-500 text-white py-3 rounded mt-4 text-lg font-bold"
            >
              Finalizar Compra
            </button>
            <button
              onClick={() => navigate("/produtos")}
              className="w-full bg-gray-300 text-gray-700 py-2 rounded mt-2"
            >
              Continuar Comprando
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Carrinho;
