import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Card from "../components/Card.jsx";
import Button from "../components/Button.jsx";
import "./ConfirmacaoAtendimento.css";

const STORAGE_KEY = "ultima_solicitacao";

function ConfirmacaoAtendimento() {
  const location = useLocation();
  const navigate = useNavigate();
  const [dados, setDados] = useState(null);

  useEffect(() => {
    const dadosRecebidos = location.state?.dados;

    if (dadosRecebidos) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(dadosRecebidos));
      setDados(dadosRecebidos);
      return;
    }

    // fallback: tenta recuperar dados salvos temporariamente
    const dadosSalvos = sessionStorage.getItem(STORAGE_KEY);
    if (dadosSalvos) {
      setDados(JSON.parse(dadosSalvos));
    } else {
      navigate("/especificacoes");
    }
  }, [location.state, navigate]);

  if (!dados) return null;

  return (
    <div className="page-container">
      <Card className="confirm-card fade-in">
        <div className="confirm-card__success">
          <span className="confirm-card__check">✓</span>
        </div>

        <h1>Solicitação enviada com sucesso!</h1>
        <p className="confirm-card__subtitle">
          Em breve um técnico da LAVTEC entrará em contato para dar
          continuidade ao conserto da sua máquina de lavar.
        </p>

        <div className="confirm-card__details">
          <div className="confirm-card__row">
            <span className="confirm-card__label">Tipo da máquina</span>
            <span className="confirm-card__value">{dados.tipo_maquina}</span>
          </div>
          <div className="confirm-card__row">
            <span className="confirm-card__label">Marca</span>
            <span className="confirm-card__value">{dados.marca}</span>
          </div>
          <div className="confirm-card__row">
            <span className="confirm-card__label">Modelo</span>
            <span className="confirm-card__value">{dados.modelo}</span>
          </div>
          <div className="confirm-card__row confirm-card__row--last">
            <span className="confirm-card__label">Defeito</span>
            <span className="confirm-card__value">{dados.defeito}</span>
          </div>
        </div>

        <Button
          onClick={() => {
            sessionStorage.removeItem(STORAGE_KEY);
            navigate("/especificacoes");
          }}
        >
          Nova Solicitação
        </Button>
      </Card>
    </div>
  );
}

export default ConfirmacaoAtendimento;
