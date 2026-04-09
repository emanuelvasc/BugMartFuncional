import React, { useState, useEffect } from "react";

function Pedidos() {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtro, setFiltro] = useState("todos");

  useEffect(() => {
    const stored = localStorage.getItem("pedidos");
    if (stored) {
      setPedidos(JSON.parse(stored));
    } else {
      setPedidos([]);
    }
    setLoading(false);
  }, []);

  const pedidosFiltrados = pedidos.filter((pedido) => {
    if (filtro === "todos") return true;
    return pedido.status === filtro;
  });

  const getStatusColor = (status) => {
    const colors = {
      entregue: "bg-green-500",
      pending: "bg-yellow-500",
      cancelado: "bg-red-500",
    };
    return colors[status] || "bg-gray-500";
  };

  const getStatusText = (status) => {
    const texts = {
      entregue: "Entregue",
      pending: "Pendente",
      cancelado: "Cancelado",
    };
    return texts[status] || "Status desconhecido";
  };

  const cancelarPedido = (id) => {
    const pedido = pedidos.find((p) => p.id === id);
    if (pedido.status === "entregue") {
      alert("Não é possível cancelar um pedido já entregue");
      return;
    }

    if (window.confirm("Tem certeza que deseja cancelar este pedido?")) {
      const novosPedidos = pedidos.map((pedido) =>
        pedido.id === id ? { ...pedido, status: "cancelado" } : pedido,
      );
      setPedidos(novosPedidos);
      localStorage.setItem("pedidos", JSON.stringify(novosPedidos));
      alert("Pedido cancelado com sucesso!");
    }
  };

  const repetirPedido = (pedido) => {
    const carrinhoAtual = JSON.parse(localStorage.getItem("carrinho") || "[]");
    pedido.itens.forEach((item) => {
      carrinhoAtual.push({
        id: Date.now(),
        nome: item,
        preco: 0,
        quantidade: 1,
      });
    });
    localStorage.setItem("carrinho", JSON.stringify(carrinhoAtual));
    alert("Itens adicionados ao carrinho!");
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="loading-spinner"></div>
        <p>Carregando histórico de pedidos...</p>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Meus Pedidos</h1>

      <div className="mb-6 flex gap-2">
        {["todos", "entregue", "pending", "cancelado"].map((tipo) => (
          <button
            key={tipo}
            onClick={() => setFiltro(tipo)}
            className={`px-4 py-2 rounded ${filtro === tipo ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700"}`}
          >
            {tipo === "todos"
              ? "Todos"
              : tipo === "pending"
                ? "Pendente"
                : tipo}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {pedidosFiltrados.length === 0 ? (
          <div className="bg-white p-8 rounded shadow text-center">
            <p className="text-gray-500">Nenhum pedido encontrado</p>
          </div>
        ) : (
          pedidosFiltrados.map((pedido) => (
            <div key={pedido.id} className="bg-white p-6 rounded shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg">Pedido #{pedido.id}</h3>
                  <p className="text-gray-600 text-sm">Data: {pedido.data}</p>
                </div>
                <span
                  className={`${getStatusColor(pedido.status)} text-white px-3 py-1 rounded text-sm`}
                >
                  {getStatusText(pedido.status)}
                </span>
              </div>

              <div className="mb-4">
                <p className="font-semibold">Itens:</p>
                <ul className="list-disc list-inside">
                  {pedido.itens.map((item, i) => (
                    <li key={i} className="text-gray-600">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-600">Total:</p>
                  <p className="font-bold text-lg">
                    R$ {pedido.total.toFixed(2)}
                  </p>
                </div>
                <div className="space-x-2">
                  {pedido.status === "pending" && (
                    <button
                      onClick={() => cancelarPedido(pedido.id)}
                      className="bg-red-500 text-white px-4 py-2 rounded"
                    >
                      Cancelar
                    </button>
                  )}
                  <button
                    onClick={() => repetirPedido(pedido)}
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                  >
                    Comprar Novamente
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Pedidos;
