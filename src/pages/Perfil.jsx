import React, { useState, useEffect, useRef } from "react";
import { useAuth } from "../contexts/AuthContext";

function Perfil() {
  const { user } = useAuth();
  const fileInputRef = useRef(null);
  const [perfil, setPerfil] = useState({
    nome: "",
    email: "",
    telefone: "",
    endereco: "",
    dataNascimento: "",
    avatar: "https://via.placeholder.com/150",
  });
  const [editando, setEditando] = useState(false);
  const [loading, setLoading] = useState(true);
  const [mensagem, setMensagem] = useState("");
  const [uploadLoading, setUploadLoading] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("perfil_usuario");
    if (stored) {
      setPerfil(JSON.parse(stored));
    } else {
      setPerfil({
        nome: user?.name || "",
        email: user?.email || "",
        telefone: "",
        endereco: "",
        dataNascimento: "",
        avatar: "https://via.placeholder.com/150",
      });
    }
    setLoading(false);
  }, [user]);

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("perfil_usuario", JSON.stringify(perfil));
    setMensagem("Perfil salvo com sucesso!");
    setEditando(false);
    setTimeout(() => setMensagem(""), 3000);
  };

  const handleChange = (e) => {
    setPerfil({ ...perfil, [e.target.name]: e.target.value });
  };

  // Função para converter imagem para Base64
  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  // Função para fazer upload do avatar
  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validar tipo de arquivo
    if (!file.type.startsWith("image/")) {
      alert("Por favor, selecione uma imagem válida (JPG, PNG, GIF)");
      return;
    }

    // Validar tamanho (máximo 2MB)
    if (file.size > 2 * 1024 * 1024) {
      alert("A imagem deve ter no máximo 2MB");
      return;
    }

    setUploadLoading(true);

    try {
      // Converter para Base64
      const base64 = await convertToBase64(file);

      // Atualizar estado e salvar no localStorage
      const novoPerfil = { ...perfil, avatar: base64 };
      setPerfil(novoPerfil);
      localStorage.setItem("perfil_usuario", JSON.stringify(novoPerfil));

      setMensagem("Avatar atualizado com sucesso!");
      setTimeout(() => setMensagem(""), 3000);
    } catch (error) {
      console.error("Erro ao fazer upload:", error);
      alert("Erro ao fazer upload da imagem. Tente novamente.");
    } finally {
      setUploadLoading(false);
    }
  };

  // Função para remover avatar
  const removerAvatar = () => {
    if (window.confirm("Deseja remover sua foto de perfil?")) {
      const novoPerfil = {
        ...perfil,
        avatar: "https://via.placeholder.com/150",
      };
      setPerfil(novoPerfil);
      localStorage.setItem("perfil_usuario", JSON.stringify(novoPerfil));
      setMensagem("Avatar removido!");
      setTimeout(() => setMensagem(""), 3000);
    }
  };

  // Função para abrir seletor de arquivo
  const abrirSeletorArquivo = () => {
    fileInputRef.current.click();
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="loading-spinner"></div>
        <p>Carregando perfil...</p>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Meu Perfil</h1>

      {mensagem && (
        <div className="bg-green-100 text-green-700 p-4 rounded mb-4">
          {mensagem}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Avatar Section */}
        <div className="bg-white p-6 rounded shadow text-center">
          <div className="relative inline-block">
            <img
              src={perfil.avatar}
              alt="Avatar"
              className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-blue-500"
            />
            {uploadLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full">
                <div className="loading-spinner w-8 h-8"></div>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleAvatarUpload}
              accept="image/*"
              className="hidden"
            />
            <button
              onClick={abrirSeletorArquivo}
              disabled={uploadLoading}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition w-full"
            >
              {uploadLoading ? "Enviando..." : "📷 Escolher Foto"}
            </button>
            <button
              onClick={removerAvatar}
              disabled={
                uploadLoading ||
                perfil.avatar === "https://via.placeholder.com/150"
              }
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition w-full"
            >
              Remover Foto
            </button>
          </div>
          <p className="text-xs text-gray-400 mt-3">
            Formatos: JPG, PNG, GIF (máx. 2MB)
          </p>
        </div>

        {/* Formulário */}
        <div className="md:col-span-2 bg-white p-6 rounded shadow">
          <div className="flex justify-between mb-4">
            <h2 className="text-xl font-bold">Dados Pessoais</h2>
            <button
              onClick={() => setEditando(!editando)}
              className="text-blue-500 hover:text-blue-700"
            >
              {editando ? "Cancelar" : "Editar"}
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block mb-2 font-semibold">Nome Completo</label>
              <input
                type="text"
                name="nome"
                value={perfil.nome || ""}
                onChange={handleChange}
                disabled={!editando}
                className="w-full p-2 border rounded-lg disabled:bg-gray-100 focus:outline-none focus:border-blue-500"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block mb-2 font-semibold">Email</label>
              <input
                type="email"
                name="email"
                value={perfil.email}
                onChange={handleChange}
                disabled={!editando}
                className="w-full p-2 border rounded-lg disabled:bg-gray-100 focus:outline-none focus:border-blue-500"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block mb-2 font-semibold">Telefone</label>
              <input
                type="tel"
                name="telefone"
                value={perfil.telefone}
                onChange={handleChange}
                disabled={!editando}
                placeholder="(XX) XXXXX-XXXX"
                className="w-full p-2 border rounded-lg disabled:bg-gray-100 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="mb-4">
              <label className="block mb-2 font-semibold">Endereço</label>
              <textarea
                name="endereco"
                value={perfil.endereco}
                onChange={handleChange}
                disabled={!editando}
                rows="3"
                className="w-full p-2 border rounded-lg disabled:bg-gray-100 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="mb-4">
              <label className="block mb-2 font-semibold">
                Data de Nascimento
              </label>
              <input
                type="date"
                name="dataNascimento"
                value={perfil.dataNascimento}
                onChange={handleChange}
                disabled={!editando}
                className="w-full p-2 border rounded-lg disabled:bg-gray-100 focus:outline-none focus:border-blue-500"
              />
            </div>

            {editando && (
              <button
                type="submit"
                className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition font-semibold"
              >
                Salvar Alterações
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

export default Perfil;
