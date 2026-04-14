import React, { useState, useEffect } from "react";

function Pedidos() {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtro, setFiltro] = useState("todos");

  // Lista de produtos com preços (mesma do Produtos.jsx)
  const produtosData = [
    { id: 1, nome: "Samsung Galaxy S21", preco: 1299.9 },
    { id: 2, nome: "Notebook Ultra", preco: 3499.9 },
    { id: 3, nome: "Fone Bluetooth", preco: 199.9 },
    { id: 4, nome: "Smartwatch Pro", preco: 599.9 },
    { id: 5, nome: "iPad Mini", preco: 1119.9 },
    { id: 6, nome: "PlayStation 5 Plus", preco: 4099.99 },
  ];

  // Função para buscar o preço do produto pelo nome (case insensitive)
  const buscarPrecoProduto = (nomeProduto) => {
    // Limpar nome para comparação (remover espaços extras)
    const nomeLimpo = nomeProduto?.trim().toLowerCase();
    const produto = produtosData.find(
      (p) => p.nome.toLowerCase() === nomeLimpo,
    );

    if (produto) {
      console.log(`Produto encontrado: ${nomeProduto} = R$ ${produto.preco}`);
      return produto.preco;
    } else {
      console.log(`Produto NÃO encontrado: ${nomeProduto}`);
      return 0;
    }
  };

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

    console.log("Itens do pedido:", pedido.itens);

    pedido.itens.forEach((itemNome) => {
      const precoProduto = buscarPrecoProduto(itemNome);

      // Verificar se o item já existe no carrinho
      const itemExistente = carrinhoAtual.find(
        (item) => item.nome === itemNome,
      );

      if (itemExistente) {
        itemExistente.quantidade += 1;
      } else {
        carrinhoAtual.push({
          id: Date.now(),
          nome: itemNome,
          preco: precoProduto,
          quantidade: 1,
        });
      }
    });

    localStorage.setItem("carrinho", JSON.stringify(carrinhoAtual));

    // Disparar evento para atualizar contador do carrinho
    window.dispatchEvent(new Event("carrinhoAtualizado"));

    alert(`${pedido.itens.length} item(ns) adicionado(s) ao carrinho!`);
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
