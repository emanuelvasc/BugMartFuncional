import React, { useState } from "react";

function Suporte() {
  const [form, setForm] = useState({
    assunto: "",
    mensagem: "",
    prioridade: "media",
  });
  const [enviando, setEnviando] = useState(false);
  const [mensagens, setMensagens] = useState([
    {
      id: 1,
      usuario: "Suporte",
      mensagem: "Olá! Como podemos ajudar?",
      data: new Date().toLocaleString(),
      lida: true,
    },
  ]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const enviarMensagem = (e) => {
    e.preventDefault();
    if (!form.mensagem.trim()) {
      alert("Digite uma mensagem");
      return;
    }

    setEnviando(true);

    const novaMensagem = {
      id: mensagens.length + 1,
      usuario: "Você",
      mensagem: form.mensagem,
      data: new Date().toLocaleString(),
      lida: true,
    };
    setMensagens([...mensagens, novaMensagem]);
    setForm({ ...form, mensagem: "" });

    setTimeout(() => {
      const resposta = {
        id: mensagens.length + 2,
        usuario: "Suporte",
        mensagem: "Recebemos sua mensagem. Em breve retornaremos o contato.",
        data: new Date().toLocaleString(),
        lida: false,
      };
      setMensagens((prev) => [...prev, resposta]);
      setEnviando(false);
    }, 2000);
  };

  const enviarEmailContato = () => {
    window.location.href = "mailto:contato@bugmart.com";
  };

  const abrirWhatsApp = () => {
    window.open("https://wa.me/5532999999999", "_blank");
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Suporte ao Cliente</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chat de suporte */}
        <div className="lg:col-span-2 bg-white rounded shadow">
          <div className="border-b p-4 bg-gray-50">
            <h2 className="font-bold">Chat de Suporte</h2>
            <p className="text-sm text-gray-600">Converse com nossa equipe</p>
          </div>
          <div className="h-96 overflow-y-auto p-4">
            {mensagens.map((msg) => (
              <div
                key={msg.id}
                className={`mb-4 ${msg.usuario === "Você" ? "text-right" : "text-left"}`}
              >
                <div
                  className={`inline-block p-3 rounded-lg ${msg.usuario === "Você" ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-800"}`}
                >
                  <p className="text-sm font-bold mb-1">{msg.usuario}</p>
                  <p>{msg.mensagem}</p>
                  <p className="text-xs mt-1 opacity-75">{msg.data}</p>
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={enviarMensagem} className="border-t p-4">
            <div className="flex gap-2">
              <input
                type="text"
                name="mensagem"
                value={form.mensagem}
                onChange={handleChange}
                placeholder="Digite sua mensagem..."
                className="flex-1 p-2 border rounded"
              />
              <button
                type="submit"
                disabled={enviando}
                className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
              >
                {enviando ? "Enviando..." : "Enviar"}
              </button>
            </div>
          </form>
        </div>

        {/* Informações de suporte */}
        <div className="space-y-4">
          <div className="bg-white p-6 rounded shadow">
            <h3 className="font-bold mb-3">Atendimento</h3>
            <p className="text-sm text-gray-600 mb-2">
              📞 Telefone: (32) 4000-0000
            </p>
            <p className="text-sm text-gray-600 mb-2">
              📧 Email: suporte@bugmart.com
            </p>
            <p className="text-sm text-gray-600">
              ⏰ Horário: Seg-Sex, 9h às 18h
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h3 className="font-bold mb-3">FAQ - Perguntas Frequentes</h3>
            <div className="space-y-3">
              <div>
                <p className="font-semibold text-sm">
                  Como rastrear meu pedido?
                </p>
                <p className="text-sm text-gray-600">
                  Acesse a seção "Meus Pedidos" no menu.
                </p>
              </div>
              <div>
                <p className="font-semibold text-sm">
                  Qual o prazo de entrega?
                </p>
                <p className="text-sm text-gray-600">
                  Consulte o frete no carrinho.
                </p>
              </div>
              <div>
                <p className="font-semibold text-sm">
                  Como cancelar uma compra?
                </p>
                <p className="text-sm text-gray-600">
                  Entre em contato com o suporte.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 🟢 NOVA SEÇÃO - FALE CONOSCO */}
      <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl">📧</span>
          <h2 className="text-2xl font-bold text-gray-800">Fale Conosco</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Informações de contato */}
          <div>
            <p className="text-gray-600 mb-2">
              <strong>Email:</strong> contato@bugmart.com
            </p>
            <p className="text-gray-600 mb-2">
              <strong>Telefone:</strong> (32) 4000-0000
            </p>
            <p className="text-gray-600 mb-2">
              <strong>WhatsApp:</strong> (32) 9 9999-9999
            </p>
            <p className="text-gray-600">
              <strong>Endereço:</strong> Rua Tiradentes, 404 - Muriaé, MG
            </p>
          </div>

          {/* Botões de ação */}
          <div>
            <button
              onClick={enviarEmailContato}
              className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition-colors"
            >
              Enviar Mensagem
            </button>
            <button
              onClick={abrirWhatsApp}
              className="w-full bg-green-500 text-white py-2 rounded mt-2 hover:bg-green-600 transition-colors"
            >
              Falar no WhatsApp
            </button>
            <p className="text-xs text-gray-400 text-center mt-3">
              *Atendimento de Segunda a Sexta, 9h às 18h
            </p>
          </div>
        </div>
      </div>

      {/* Rodapé */}
      <div className="mt-8 text-center text-gray-400 text-sm">
        <p>🐛 © 2026 BugMart - Todos os direitos reservados</p>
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

export default Suporte;
