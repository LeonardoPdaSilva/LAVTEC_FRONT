import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api.js";
import Card from "../components/Card.jsx";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";
import Alert from "../components/Alert.jsx";
import "./EspecificacoesMaquina.css";

function EspecificacoesMaquina() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    tipo_maquina: "",
    marca: "",
    modelo: "",
    defeito: "",
  });
  const [erro, setErro] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");
    setLoading(true);

    const idUsuario = localStorage.getItem("id_usuario");

    if (!idUsuario) {
      setErro("Sessão expirada. Faça login novamente.");
      setLoading(false);
      navigate("/");
      return;
    }

    const payload = {
      ...form,
      id_usuario: idUsuario,
    };

    try {
      await api.post("/solicitacoes", payload);
      navigate("/confirmacao", { state: { dados: form } });
    } catch (err) {
      const mensagemApi =
        err.response?.data?.message ||
        err.response?.data?.erro ||
        "Não foi possível enviar a solicitação. Tente novamente.";
      setErro(mensagemApi);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page-container">
      <Card className="specs-card fade-in">
        <div className="specs-card__header">
          <span className="specs-card__icon">🧺</span>
          <h1>Especificações da máquina de lavar</h1>
          <p>Preencha os dados abaixo para solicitar o conserto da sua máquina</p>
        </div>

        <form onSubmit={handleSubmit}>
          <Alert type="error" message={erro} />

          <div className="specs-card__grid">
            <Input
              label="Tipo da máquina"
              name="tipo_maquina"
              icon="🧺"
              placeholder="Ex: Lavadora, Lava e seca..."
              value={form.tipo_maquina}
              onChange={handleChange}
              required
            />

            <Input
              label="Marca"
              name="marca"
              icon="🏷️"
              placeholder="Ex: Brastemp, Electrolux..."
              value={form.marca}
              onChange={handleChange}
              required
            />

            <Input
              label="Modelo"
              name="modelo"
              icon="🔢"
              placeholder="Ex: BWK11AB"
              value={form.modelo}
              onChange={handleChange}
              required
            />
          </div>

          <Input
            label="Descreva o defeito"
            name="defeito"
            as="textarea"
            icon="⚠️"
            placeholder="Ex: Não está centrifugando, fazendo barulho, vazando água..."
            value={form.defeito}
            onChange={handleChange}
            required
          />

          <Button type="submit" loading={loading}>
            Solicitar Atendimento
          </Button>
        </form>
      </Card>
    </div>
  );
}

export default EspecificacoesMaquina;
