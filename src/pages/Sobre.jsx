import React, { useState, useEffect } from "react";

function Sobre() {
  const [loading, setLoading] = useState(true);
  const [contadorVisitas, setContadorVisitas] = useState(0);
  const [equipe, setEquipe] = useState([]);

  useEffect(() => {
    // Dados da equipe mantidos como você enviou, apenas corrigindo erros
    setEquipe([
      {
        id: 1,
        nome: "Ana Silva",
        cargo: "CEO & Fundadora",
        imagem: "https://randomuser.me/api/portraits/women/1.jpg",
        descricao: "Fundadora da BugMart com mais de 10 anos de experiência",
        redeSocial: "@anabugmart",
      },
      {
        id: 2,
        nome: "Carlos Santos",
        cargo: "Diretor de Operações",
        imagem:
          "https://cdn.prod.website-files.com/655255a32a2b91a7971b548f/67057b742d928da5525f4abf_Seguro-de-vida-02.webp",
        descricao: "Ligado as operações diárias da BugMart",
        redeSocial: "@carlosbugmart",
      },
      {
        id: 3,
        nome: "Diego Bouzada", // Nome corrigido (antes estava undefined)
        cargo: "Desenvolvedor",
        imagem:
          "https://diasadvocaciaservidores.com/wp-content/uploads/2023/07/Funcionario-Publico-pode-ter-Empresa-1024x683.jpg",
        descricao: "Responsável pelo desenvolvimento do site",
        redeSocial: "@devbugmart",
      },
      {
        id: 4, // ID corrigido (antes era 2 duplicado)
        nome: "Mariana Costa",
        cargo: "Atendimento ao Cliente",
        imagem: "https://randomuser.me/api/portraits/women/3.jpg",
        descricao: "Especialista em experiência do cliente",
        redeSocial: "@maribugmart",
      },
    ]);

    // Contador de visitas
    const visitas = localStorage.getItem("sobre_visitas");
    if (visitas) {
      setContadorVisitas(parseInt(visitas) + 1);
      localStorage.setItem("sobre_visitas", parseInt(visitas) + 1);
    } else {
      setContadorVisitas(1);
      localStorage.setItem("sobre_visitas", 1);
    }

    setLoading(false);
  }, []);

  const valores = [
    {
      titulo: "Qualidade",
      descricao: "Produtos selecionados com os melhores padrões",
    },
    {
      titulo: "Inovação",
      descricao: "Sempre buscando as melhores tecnologias",
    },
    {
      titulo: "Compromisso",
      descricao: "Comprometidos com a satisfação do cliente",
    },
    {
      titulo: "Sustentabilidade",
      descricao: "Comprometidos com o meio ambiente",
    },
  ];

  const enviarEmail = () => {
    window.location.href = "mailto:contato@bugmart.com";
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="loading-spinner mx-auto"></div>
        <p className="text-center mt-4">Carregando informações...</p>
        <p className="text-center text-sm text-gray-400 mt-2">
          Conhecendo a loja que ama bugs!
        </p>
      </div>
    );
  }

  return (
    <div className="p-8">
      {/* Cabeçalho da página */}
      <div className="text-center mb-12">
        <div className="text-6xl mb-4"></div>
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Sobre a BugMart
        </h1>
        <div className="w-24 h-1 bg-blue-500 mx-auto"></div>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          Conheça nossa história, missão e os valores que nos movem
        </p>
      </div>

      {/* Contador de visitas */}
      <div className="bg-gray-100 p-3 rounded-lg text-center mb-8">
        <p className="text-sm text-gray-600">
          Esta página já foi visitada {contadorVisitas} vezes
        </p>
      </div>

      {/* Seção de História */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl"></span>
          <h2 className="text-2xl font-bold text-gray-800">Nossa História</h2>
        </div>
        <div className="space-y-4 text-gray-600">
          <p>
            A <strong>BugMart</strong> nasceu em 2020 com o sonho de
            revolucionar a forma como as pessoas compram online. Começamos como
            um pequeno negócio e hoje somos referência em qualidade e
            atendimento.
          </p>
          <p>
            Nossa jornada é marcada pela inovação constante e pelo compromisso
            com a satisfação dos nossos clientes. Cada produto em nosso catálogo
            é cuidadosamente selecionado para garantir a melhor experiência de
            compra.
          </p>
          <p className="text-gray-400 text-sm">
            *Fundada em 2020, a BugMart completa 6 anos de mercado em 2026
          </p>
        </div>
      </div>

      {/* Missão, Visão e Valores */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-lg p-6 text-center">
          <span className="text-4xl block mb-3"></span>
          <h3 className="text-xl font-bold mb-2">Missão</h3>
          <p className="text-gray-600">
            Oferecer produtos de qualidade com preços acessíveis e atendimento
            excepcional
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 text-center">
          <span className="text-4xl block mb-3"></span>
          <h3 className="text-xl font-bold mb-2">Visão</h3>
          <p className="text-gray-600">
            Ser referência em e-commerce na América Latina até 2030
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 text-center">
          <span className="text-4xl block mb-3"></span>
          <h3 className="text-xl font-bold mb-2">Valores</h3>
          <ul className="text-gray-600 text-left list-disc list-inside">
            {valores.map((valor, index) => (
              <li key={index}>
                <strong>{valor.titulo}:</strong> {valor.descricao}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 🟢 SEÇÃO DA EQUIPE - MANTIDA IGUAL AO SEU CÓDIGO */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-3xl"></span>
          <h2 className="text-2xl font-bold text-gray-800">Nossa Equipe</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {equipe.map((membro, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg overflow-hidden text-center"
            >
              <img
                src={membro.imagem}
                alt={membro.nome || "Membro da equipe"}
                className="w-32 h-32 rounded-full mx-auto mt-6 object-cover"
                loading="lazy"
              />
              <div className="p-4">
                <h3 className="font-bold text-lg">{membro.nome}</h3>
                <p className="text-blue-600 text-sm mb-2">{membro.cargo}</p>
                <p className="text-gray-600 text-sm">{membro.descricao}</p>
                {membro.redeSocial && (
                  <p className="text-gray-400 text-xs mt-2">
                    {membro.redeSocial}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Diferenciais */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-8 mb-8">
        <h2 className="text-2xl font-bold text-center mb-6 text-white">
          Por que escolher a BugMart?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
          {/* Frete Grátis */}
          <div>
            <div className="flex justify-center mb-2">
              <svg
                className="w-10 h-10 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M7 16h10"
                />
              </svg>
            </div>
            <p className="font-semibold text-white">Frete Grátis</p>
            <p className="text-sm opacity-75 text-white">
              Para compras acima de R$200
            </p>
          </div>

          {/* Parcelamento */}
          <div>
            <div className="flex justify-center mb-2">
              <svg
                className="w-10 h-10 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                />
              </svg>
            </div>
            <p className="font-semibold text-white">Parcele em até 12x</p>
            <p className="text-sm opacity-75 text-white">Sem juros no cartão</p>
          </div>

          {/* Compra Segura */}
          <div>
            <div className="flex justify-center mb-2">
              <svg
                className="w-10 h-10 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <p className="font-semibold text-white">Compra Segura</p>
            <p className="text-sm opacity-75 text-white">
              Site protegido e confiável
            </p>
          </div>

          {/* Garantia */}
          <div>
            <div className="flex justify-center mb-2">
              <svg
                className="w-10 h-10 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                />
              </svg>
            </div>
            <p className="font-semibold text-white">Garantia de Qualidade</p>
            <p className="text-sm opacity-75 text-white">
              Produtos originais e testados
            </p>
          </div>
        </div>
      </div>
      {/* Rodapé da página */}
      <div className="mt-8 text-center text-gray-400 text-sm">
        <p>© 2026 BugMart - Todos os direitos reservados</p>
        <p className="mt-1">
          <a href="#" className="hover:text-gray-600">
            Termos de Uso
          </a>{" "}
          |{" "}
          <a href="#" className="hover:text-gray-600">
            Política de Privacidade
          </a>
        </p>
        <p className="text-xs text-gray-400 mt-2">
          BugMart - Qualidade e inovação para você!
        </p>
      </div>
    </div>
  );
}

export default Sobre;
