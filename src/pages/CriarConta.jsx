import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CriarConta() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    // Validações
    if (!nome.trim()) {
      setError("Por favor, digite seu nome completo");
      setLoading(false);
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      setError("Por favor, digite um email válido");
      setLoading(false);
      return;
    }

    if (password.length < 4) {
      setError("A senha deve ter pelo menos 4 caracteres");
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError("As senhas não coincidem");
      setLoading(false);
      return;
    }

    // Verificar se email já está cadastrado
    const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
    const usuarioExistente = usuarios.find((u) => u.email === email);

    if (usuarioExistente) {
      setError("Este email já está cadastrado. Faça login.");
      setLoading(false);
      return;
    }

    // Salvar novo usuário
    const novoUsuario = {
      id: Date.now(),
      nome: nome,
      email: email,
      senha: password,
      role: "user",
      provider: "email",
      dataCriacao: new Date().toISOString(),
    };

    usuarios.push(novoUsuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    setSuccess("Conta criada com sucesso! Redirecionando para o login...");

    setTimeout(() => {
      navigate("/login");
    }, 2000);

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600">
      <div className="bg-white p-8 rounded-lg shadow-xl w-96">
        <div className="flex justify-center mb-6">
          <div className="text-center">
            <div className="relative w-24 h-24 mx-auto mb-3">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-700 transform rotate-45 rounded-2xl shadow-lg"></div>
              <div className="absolute inset-2 bg-gradient-to-tr from-blue-500 to-purple-600 transform rotate-12 rounded-xl"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <svg
                  className="w-10 h-10 text-white"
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
              </div>
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full"></div>
              <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-green-400 rounded-full"></div>
            </div>
            <h1 className="text-2xl font-black text-gray-800 tracking-tight">
              BUG<span className="text-blue-600">MART</span>
            </h1>
            <p className="text-xs text-gray-400 mt-1 font-semibold tracking-wide">
              CRIAR CONTA
            </p>
            <div className="flex justify-center gap-1 mt-2">
              <div className="w-6 h-0.5 bg-blue-500 rounded-full"></div>
              <div className="w-3 h-0.5 bg-purple-500 rounded-full"></div>
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2 font-semibold">
              Nome Completo
            </label>
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              placeholder="Digite seu nome completo"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2 font-semibold">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              placeholder="Digite seu email"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2 font-semibold">
              Senha
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              placeholder="Digite sua senha (mínimo 4 caracteres)"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 mb-2 font-semibold">
              Confirmar Senha
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              placeholder="Confirme sua senha"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition mb-4 font-bold"
          >
            {loading ? "Criando conta..." : "CRIAR CONTA"}
          </button>
        </form>

        <div className="text-center">
          <p className="text-sm text-gray-600">
            Já tem uma conta?{" "}
            <button
              onClick={() => navigate("/login")}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Faça login
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
