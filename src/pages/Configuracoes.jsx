import React, { useState, useEffect } from "react";

function Configuracoes() {
  const [config, setConfig] = useState({
    tema: "light",
    notificacoes: true,
    idioma: "pt-BR",
    modoEscuroAutomatico: false,
    emailNotificacoes: "",
  });
  const [salvando, setSalvando] = useState(false);
  const [mensagem, setMensagem] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("configuracoes");
    if (stored) {
      const savedConfig = JSON.parse(stored);
      setConfig(savedConfig);
      aplicarTema(savedConfig.tema);
    }
  }, []);

  const aplicarTema = (tema) => {
    if (tema === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const verificarModoEscuroAutomatico = () => {
    if (config.modoEscuroAutomatico) {
      const hora = new Date().getHours();
      const isNoite = hora >= 18 || hora <= 6;
      if (isNoite) {
        aplicarTema("dark");
      } else {
        aplicarTema("light");
      }
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const novoConfig = {
      ...config,
      [name]: type === "checkbox" ? checked : value,
    };
    setConfig(novoConfig);

    if (name === "tema") {
      aplicarTema(value);
    }

    if (name === "modoEscuroAutomatico") {
      if (checked) {
        verificarModoEscuroAutomatico();
      } else {
        aplicarTema(config.tema);
      }
    }
  };

  const salvarConfiguracoes = () => {
    setSalvando(true);
    localStorage.setItem("configuracoes", JSON.stringify(config));

    if (config.modoEscuroAutomatico) {
      verificarModoEscuroAutomatico();
    } else {
      aplicarTema(config.tema);
    }

    setMensagem("Configurações salvas com sucesso!");
    setSalvando(false);
    setTimeout(() => setMensagem(""), 3000);
  };

  const resetarPadrao = () => {
    if (
      window.confirm("Deseja resetar todas as configurações para o padrão?")
    ) {
      const padrao = {
        tema: "light",
        notificacoes: true,
        idioma: "pt-BR",
        modoEscuroAutomatico: false,
        emailNotificacoes: "",
      };
      setConfig(padrao);
      localStorage.setItem("configuracoes", JSON.stringify(padrao));
      aplicarTema("light");
      alert("Configurações resetadas!");
    }
  };

  const limparDados = () => {
    if (
      window.confirm(
        "ATENÇÃO: Isso irá remover todos os dados do sistema. Tem certeza?",
      )
    ) {
      localStorage.clear();
      alert("Todos os dados foram removidos!");
      window.location.reload();
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Configurações do Sistema</h1>

      {mensagem && (
        <div className="bg-green-100 text-green-700 p-4 rounded mb-4">
          {mensagem}
        </div>
      )}

      <div className="bg-white rounded shadow">
        <div className="border-b p-6">
          <h2 className="text-xl font-bold mb-4">Aparência</h2>

          <div className="mb-4">
            <label className="block mb-2">Tema</label>
            <select
              name="tema"
              value={config.tema}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            >
              <option value="light">Claro</option>
              <option value="dark">Escuro</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                name="modoEscuroAutomatico"
                checked={config.modoEscuroAutomatico}
                onChange={handleChange}
                className="mr-2"
              />
              Modo escuro automático (baseado no horário - 18h às 6h)
            </label>
            <p className="text-xs text-gray-400 mt-1">
              Quando ativado, o tema escuro será aplicado automaticamente à
              noite
            </p>
          </div>
        </div>

        <div className="border-b p-6">
          <h2 className="text-xl font-bold mb-4">Notificações</h2>

          <div className="mb-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                name="notificacoes"
                checked={config.notificacoes}
                onChange={handleChange}
                className="mr-2"
              />
              Receber notificações do sistema
            </label>
          </div>

          <div className="mb-4">
            <label className="block mb-2">Email para notificações</label>
            <input
              type="email"
              name="emailNotificacoes"
              value={config.emailNotificacoes}
              onChange={handleChange}
              placeholder="seu@email.com"
              className="w-full p-2 border rounded"
            />
          </div>
        </div>

        <div className="border-b p-6">
          <h2 className="text-xl font-bold mb-4">Preferências</h2>

          <div className="mb-4">
            <label className="block mb-2">Idioma</label>
            <select
              name="idioma"
              value={config.idioma}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            >
              <option value="pt-BR">Português (Brasil)</option>
              <option value="en-US">English (US)</option>
            </select>
          </div>
        </div>

        <div className="p-6">
          <h2 className="text-xl font-bold mb-4 text-red-600">Área Perigosa</h2>
          <button
            onClick={limparDados}
            className="bg-red-500 text-white px-4 py-2 rounded mr-2 hover:bg-red-600 transition"
          >
            Limpar Todos os Dados
          </button>
          <button
            onClick={resetarPadrao}
            className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 transition"
          >
            Resetar Padrões
          </button>
          <p className="text-xs text-gray-400 mt-2">
            Essas ações não podem ser desfeitas
          </p>
        </div>

        <div className="bg-gray-50 p-6 rounded-b flex justify-end">
          <button
            onClick={salvarConfiguracoes}
            disabled={salvando}
            className="bg-blue-500 text-white px-6 py-2 rounded disabled:opacity-50 hover:bg-blue-600 transition"
          >
            {salvando ? "Salvando..." : "Salvar Configurações"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Configuracoes;
