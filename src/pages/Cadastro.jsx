import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api.js";
import Card from "../components/Card.jsx";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";
import Alert from "../components/Alert.jsx";
import "./Cadastro.css";

function Cadastro() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nome: "",
    telefone: "",
    endereco: "",
    senha: "",
  });
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");
    setSucesso("");
    setLoading(true);

    try {
      await api.post("/usuarios", form);
      setSucesso("Cadastro realizado com sucesso! Redirecionando...");

      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (err) {
      const mensagemApi =
        err.response?.data?.message ||
        err.response?.data?.erro ||
        "Não foi possível concluir o cadastro.";
      setErro(mensagemApi);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page-container">
      <Card className="auth-card fade-in">
        <div className="auth-card__header">
          <span className="auth-card__icon">📝</span>
          <h1>Criar conta</h1>
          <p>Cadastre-se na LAVTEC e solicite o reparo da sua máquina de lavar</p>
        </div>

        <form onSubmit={handleSubmit}>
          <Alert type="error" message={erro} />
          <Alert type="success" message={sucesso} />

          <Input
            label="Nome completo"
            name="nome"
            icon="👤"
            placeholder="Seu nome"
            value={form.nome}
            onChange={handleChange}
            required
          />

          <Input
            label="Telefone"
            name="telefone"
            type="tel"
            icon="📱"
            placeholder="(00) 00000-0000"
            value={form.telefone}
            onChange={handleChange}
            required
          />

          <Input
            label="Endereço"
            name="endereco"
            icon="📍"
            placeholder="Rua, número, bairro"
            value={form.endereco}
            onChange={handleChange}
            required
          />

          <Input
            label="Senha"
            name="senha"
            type="password"
            icon="🔒"
            placeholder="Crie uma senha"
            value={form.senha}
            onChange={handleChange}
            required
          />

          <Button type="submit" loading={loading}>
            Cadastrar
          </Button>
        </form>

        <p className="auth-card__footer">
          Já tem conta? <Link to="/">Fazer login</Link>
        </p>
      </Card>
    </div>
  );
}

export default Cadastro;
