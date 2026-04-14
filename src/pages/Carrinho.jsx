import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Carrinho() {
  const [carrinho, setCarrinho] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cupom, setCupom] = useState("");
  const [desconto, setDesconto] = useState(0);
  const navigate = useNavigate();

  // Lista de produtos com preços corretos
  const produtosData = [
    { id: 1, nome: "Samsung Galaxy S21", preco: 1299.9 },
    { id: 2, nome: "Notebook Ultra", preco: 3499.9 },
    { id: 3, nome: "Fone Bluetooth", preco: 199.9 },
    { id: 4, nome: "Smartwatch Pro", preco: 599.9 },
    { id: 5, nome: "iPad Mini", preco: 1119.9 },
    { id: 6, nome: "PlayStation 5 Plus", preco: 4099.99 },
  ];

  // Função para buscar o preço correto do produto
  const buscarPrecoProduto = (nomeProduto) => {
    const produto = produtosData.find((p) => p.nome === nomeProduto);
    return produto ? produto.preco : 0;
  };

  // Função para corrigir os preços do carrinho
  const corrigirPrecosCarrinho = (itens) => {
    return itens.map((item) => ({
      ...item,
      preco: item.preco > 0 ? item.preco : buscarPrecoProduto(item.nome),
    }));
  };

  useEffect(() => {
    const stored = localStorage.getItem("carrinho");
    if (stored) {
      let itens = JSON.parse(stored);
      // Corrigir preços que estão zerados
      itens = corrigirPrecosCarrinho(itens);
      setCarrinho(itens);
      localStorage.setItem("carrinho", JSON.stringify(itens));
    } else {
      setCarrinho([]);
    }
    setLoading(false);
  }, []);

  const atualizarQuantidade = (index, quantidade) => {
    if (quantidade < 1) {
      removerItem(index);
      return;
    }

    const novoCarrinho = [...carrinho];
    novoCarrinho[index].quantidade = parseInt(quantidade);
    setCarrinho(novoCarrinho);
    localStorage.setItem("carrinho", JSON.stringify(novoCarrinho));
    window.dispatchEvent(new Event("carrinhoAtualizado"));
  };

  const removerItem = (index) => {
    if (window.confirm("Deseja remover este item do carrinho?")) {
      const novoCarrinho = carrinho.filter((_, i) => i !== index);
      setCarrinho(novoCarrinho);
      localStorage.setItem("carrinho", JSON.stringify(novoCarrinho));
      window.dispatchEvent(new Event("carrinhoAtualizado"));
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
      const preco = item.preco > 0 ? item.preco : buscarPrecoProduto(item.nome);
      return total + preco * item.quantidade;
    }, 0);
    return subtotal - (subtotal * desconto) / 100;
  };

  const finalizarCompra = () => {
    if (carrinho.length === 0) {
      alert("Carrinho vazio");
      return;
    }

    // Corrigir preços antes de finalizar
    const carrinhoCorrigido = corrigirPrecosCarrinho(carrinho);
    setCarrinho(carrinhoCorrigido);
    localStorage.setItem("carrinho", JSON.stringify(carrinhoCorrigido));

    const pedidos = JSON.parse(localStorage.getItem("pedidos") || "[]");
    const novoPedido = {
      id: Date.now(),
      data: new Date().toISOString().split("T")[0],
      total: calcularTotal(),
      status: "pending",
      itens: carrinhoCorrigido.map((item) => item.nome),
    };
    pedidos.push(novoPedido);
    localStorage.setItem("pedidos", JSON.stringify(pedidos));

    localStorage.removeItem("carrinho");
    setCarrinho([]);
    setDesconto(0);
    setCupom("");

    window.dispatchEvent(new Event("carrinhoAtualizado"));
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
                {carrinho.map((item, index) => {
                  const preco =
                    item.preco > 0 ? item.preco : buscarPrecoProduto(item.nome);
                  const subtotal = preco * item.quantidade;
                  return (
                    <tr key={index} className="border-b">
                      <td className="p-3">{item.nome || "Produto"}</td>
                      <td className="p-3">R$ {preco.toFixed(2)}</td>
                      <td className="p-3">
                        <input
                          type="number"
                          value={item.quantidade}
                          onChange={(e) =>
                            atualizarQuantidade(index, e.target.value)
                          }
                          className="w-20 p-1 border rounded text-center"
                          min="1"
                        />
                      </td>
                      <td className="p-3">R$ {subtotal.toFixed(2)}</td>
                      <td className="p-3">
                        <button
                          onClick={() => removerItem(index)}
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
