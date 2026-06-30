import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api.js";
import Card from "../components/Card.jsx";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";
import Alert from "../components/Alert.jsx";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ telefone: "", senha: "" });
  const [erro, setErro] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");
    setLoading(true);

    try {
      await api.post("/login", form);

      // A API não retorna o id do usuário no login, então buscamos
      // a lista de usuários e encontramos o usuário pelo telefone.
      const { data: usuarios } = await api.get("/usuarios");
      const usuarioEncontrado = usuarios.find(
        (u) => u.telefone === form.telefone
      );

      if (usuarioEncontrado) {
        localStorage.setItem("id_usuario", usuarioEncontrado.id);
        localStorage.setItem("nome", usuarioEncontrado.nome);
        localStorage.setItem("telefone", usuarioEncontrado.telefone);
      }

      navigate("/especificacoes");
    } catch (err) {
      setErro("Telefone ou senha inválidos");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page-container">
      <Card className="auth-card fade-in">
        <div className="auth-card__header">
          <span className="auth-card__icon">🧺</span>
          <h1>Bem-vindo de volta</h1>
          <p>Entre para solicitar o conserto da sua máquina de lavar</p>
        </div>

        <form onSubmit={handleSubmit}>
          <Alert type="error" message={erro} />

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
            label="Senha"
            name="senha"
            type="password"
            icon="🔒"
            placeholder="Sua senha"
            value={form.senha}
            onChange={handleChange}
            required
          />

          <Button type="submit" loading={loading}>
            Entrar
          </Button>
        </form>

        <p className="auth-card__footer">
          Ainda não tem conta? <Link to="/cadastro">Cadastre-se</Link>
        </p>
      </Card>
    </div>
  );
}

export default Login;
