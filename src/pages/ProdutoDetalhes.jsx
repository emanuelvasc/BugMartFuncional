import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function ProdutoDetalhes() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [produto, setProduto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantidade, setQuantidade] = useState(1);
  const [mensagem, setMensagem] = useState("");

  useEffect(() => {
    const produtosData = [
      {
        id: 1,
        nome: "Samsung Galaxy S21",
        preco: 1299.9,
        parcela: 10,
        imagem:
          "https://img.odcdn.com.br/wp-content/uploads/2021/04/samsung-galaxy-s21-fe003-1920x1080.jpg",
        estoque: 15,
        descricao:
          "Smartphone com câmera de 48MP, tela de 6.2 polegadas, bateria de 4000mAh, processador de última geração.",
        especificacoes: [
          "Tela: 6.2 polegadas Dynamic AMOLED",
          "Processador: Snapdragon 888",
          "RAM: 8GB",
          "Armazenamento: 128GB",
          "Câmera: 48MP + 12MP + 5MP",
          "Bateria: 4000mAh",
        ],
      },
      {
        id: 2,
        nome: "Notebook Ultra",
        preco: 3499.9,
        parcela: 12,
        imagem:
          "https://www.lojaspresidente.com.br/media/catalog/product/cache/1/image/9df78eab33525d08d6e5fb8d27136e95/n/o/notebook-ultra-windows-11-home-tela-15-6-pol-processador-celeron-n4020c-memoria-4gb-128gb-emmc-ub260-multilaser-_1.jpg",
        estoque: 8,
        descricao:
          "Notebook para jogos e trabalho com processador Intel Core i7, 16GB RAM, SSD 512GB.",
        especificacoes: [
          "Tela: 15.6 polegadas Full HD",
          "Processador: Intel Core i7",
          "RAM: 16GB DDR4",
          "Armazenamento: 512GB SSD",
          "Placa de Vídeo: NVIDIA GTX 1650",
          "Sistema: Windows 11",
        ],
      },
      {
        id: 3,
        nome: "Fone Bluetooth",
        preco: 199.9,
        parcela: 3,
        imagem:
          "https://s2-techtudo.glbimg.com/USDiTDVDKb_Ym-sn56Ub4OSlXQI=/0x0:1200x800/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_08fbf48bc0524877943fe86e43087e7a/internal_photos/bs/2021/i/p/uA97ShT5aCgZXxBoAxCw/airpro.jpg",
        estoque: 0,
        descricao:
          "Fone Bluetooth com cancelamento de ruído ativo, bateria de 24 horas, carregamento rápido.",
        especificacoes: [
          "Conexão: Bluetooth 5.0",
          "Cancelamento de Ruído: Sim",
          "Bateria: 24 horas",
          "Carregamento: USB-C",
          "Resistência: IPX4",
          "Cor: Branco",
        ],
      },
      {
        id: 4,
        nome: "Smartwatch Pro",
        preco: 599.9,
        parcela: 6,
        imagem:
          "https://resource.megaeletronicos.com/uploads/Blog/1769189477_6973b065c3a2e.webp",
        estoque: 12,
        descricao:
          "Smartwatch com monitoramento de saúde, GPS, notificações e bateria de longa duração.",
        especificacoes: [
          "Tela: 1.4 polegadas AMOLED",
          "Monitoramento: Frequência cardíaca, oxigênio no sangue",
          "GPS: Integrado",
          "Bateria: 7 dias",
          "Resistência: 5ATM",
          "Compatível: Android e iOS",
        ],
      },
      {
        id: 5,
        nome: "iPad Mini",
        preco: 1119.9,
        parcela: 8,
        imagem:
          "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/ipad-mini-smart-folio-keyboard-select-gallery-1-202410_FMT_WHH?wid=2560&hei=1440&fmt=p-jpg&qlt=80&.v=MnRlUWFNNTNQeVpIT2Z5RnpuQnI4d3NLNTB6Zy9kY2o4bEU4S2htM3F2aURaUjE5SXdsZW9tb0lNdUl4cjJGWGgxQ1dZd0djY0RNSXR2bTdvZ0hKcU9OTHlWMldRSVkrK2JXakh2ZVlwWUM4VzdPRjFweXV0dDJSWTFJd1Q3Y0M3eEt6UTJVN1hLWWc4T0tTa3ovRlV2SEEyTjNRUzlucTloa2Nub0VJS0Q0&traceId=1",
        estoque: 5,
        descricao:
          "Tablet Apple com tela de 8.3 polegadas, chip A15 Bionic, compatível com Apple Pencil.",
        especificacoes: [
          "Tela: 8.3 polegadas Liquid Retina",
          "Processador: Apple A15 Bionic",
          "Armazenamento: 64GB/256GB",
          "Câmera: 12MP",
          "Bateria: 10 horas",
          "Sistema: iPadOS",
        ],
      },
      {
        id: 6,
        nome: "PlayStation 5 Plus",
        preco: 4099.99,
        parcela: 12,
        imagem:
          "https://files.meiobit.com/wp-content/uploads/2020/09/playstation-5.jpg",
        estoque: 8,
        descricao:
          "Console de última geração com gráficos em 4K, SSD ultrarrápido, controle DualSense.",
        especificacoes: [
          "Armazenamento: 825GB SSD",
          "Resolução: 4K/120Hz",
          "Ray Tracing: Sim",
          "Controle: DualSense com feedback tátil",
          "Leitor: 4K UHD Blu-ray",
          "Backwards: Compatível com PS4",
        ],
      },
    ];

    const produtoEncontrado = produtosData.find((p) => p.id === parseInt(id));
    setProduto(produtoEncontrado);
    setLoading(false);
  }, [id]);

  const adicionarAoCarrinho = () => {
    if (produto.estoque === 0) {
      alert("Produto sem estoque!");
      return;
    }

    const carrinhoAtual = JSON.parse(localStorage.getItem("carrinho") || "[]");
    const itemExistente = carrinhoAtual.find((item) => item.id === produto.id);

    if (itemExistente) {
      itemExistente.quantidade += quantidade;
    } else {
      carrinhoAtual.push({
        id: produto.id,
        nome: produto.nome,
        preco: produto.preco,
        quantidade: quantidade,
      });
    }

    localStorage.setItem("carrinho", JSON.stringify(carrinhoAtual));

    // 🔴 ATUALIZAR CONTADOR DO CARRINHO
    window.dispatchEvent(new Event("carrinhoAtualizado"));

    setMensagem(`${quantidade}x ${produto.nome} adicionado ao carrinho!`);
    setTimeout(() => setMensagem(""), 3000);
  };

  const formatarPreco = (preco) => {
    return `R$ ${preco.toFixed(2)}`;
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="loading-spinner mx-auto"></div>
        <p className="text-center mt-4">Carregando detalhes do produto...</p>
      </div>
    );
  }

  if (!produto) {
    return (
      <div className="p-8 text-center">
        <h1 className="text-3xl font-bold mb-4">Produto não encontrado</h1>
        <button
          onClick={() => navigate("/produtos")}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Voltar para loja
        </button>
      </div>
    );
  }

  return (
    <div className="p-8">
      {mensagem && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded shadow-lg z-50">
          {mensagem}
        </div>
      )}

      <button
        onClick={() => navigate("/produtos")}
        className="mb-6 text-blue-600 hover:text-blue-800 flex items-center gap-2"
      >
        ← Voltar para produtos
      </button>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6">
          <div>
            <img
              src={produto.imagem}
              alt={produto.nome}
              className="w-full h-auto rounded-lg object-cover"
            />
          </div>

          <div>
            <h1 className="text-3xl font-bold mb-2">{produto.nome}</h1>

            <div className="flex items-center gap-4 mb-4">
              <span
                className={`px-3 py-1 rounded-full text-sm ${produto.estoque > 0 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
              >
                {produto.estoque > 0
                  ? ` ${produto.estoque} em estoque`
                  : " Esgotado"}
              </span>
              {produto.estoque > 0 && produto.estoque < 5 && (
                <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                  Últimas unidades!
                </span>
              )}
            </div>

            <div className="mb-4">
              <span className="text-3xl font-bold text-blue-600">
                {formatarPreco(produto.preco)}
              </span>
              <p className="text-sm text-gray-500 mt-1">
                ou {produto.parcela}x de R${" "}
                {(produto.preco / produto.parcela).toFixed(2)} sem juros
              </p>
            </div>

            <div className="mb-6">
              <h3 className="font-bold text-lg mb-2">Descrição</h3>
              <p className="text-gray-600">{produto.descricao}</p>
            </div>

            {produto.especificacoes && (
              <div className="mb-6">
                <h3 className="font-bold text-lg mb-2">
                  Especificações Técnicas
                </h3>
                <ul className="list-disc list-inside space-y-1 text-gray-600">
                  {produto.especificacoes.map((esp, index) => (
                    <li key={index}>{esp}</li>
                  ))}
                </ul>
              </div>
            )}

            {produto.estoque > 0 && (
              <div className="mb-4">
                <label className="block mb-2 font-semibold">Quantidade</label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantidade(Math.max(1, quantidade - 1))}
                    className="w-10 h-10 bg-gray-200 rounded-full hover:bg-gray-300"
                  >
                    -
                  </button>
                  <span className="text-xl font-semibold w-12 text-center">
                    {quantidade}
                  </span>
                  <button
                    onClick={() =>
                      setQuantidade(Math.min(produto.estoque, quantidade + 1))
                    }
                    className="w-10 h-10 bg-gray-200 rounded-full hover:bg-gray-300"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            <button
              onClick={adicionarAoCarrinho}
              disabled={produto.estoque === 0}
              className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                produto.estoque > 0
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              {produto.estoque > 0
                ? "🛒 Adicionar ao Carrinho"
                : "🚫 Indisponível"}
            </button>

            <button
              onClick={() => navigate("/carrinho")}
              className="w-full mt-3 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Ir para o Carrinho
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProdutoDetalhes;
