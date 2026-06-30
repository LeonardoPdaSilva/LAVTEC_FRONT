import { useNavigate, useLocation } from "react-router-dom";
import "./Header.css";

function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const nome = localStorage.getItem("nome");
  const logado = Boolean(localStorage.getItem("id_usuario"));

  function handleSair() {
    localStorage.removeItem("id_usuario");
    localStorage.removeItem("nome");
    localStorage.removeItem("telefone");
    navigate("/");
  }

  const ocultarAcoes = location.pathname === "/" || location.pathname === "/cadastro";

  return (
    <header className="header">
      <div className="header__content">
        <div className="header__brand" onClick={() => navigate(logado ? "/especificacoes" : "/")}>
          <span className="header__logo">🧺</span>
          <span className="header__title">LAVTEC</span>
        </div>

        {!ocultarAcoes && logado && (
          <div className="header__actions">
            <span className="header__user">Olá, {nome || "usuário"}</span>
            <button className="header__logout" onClick={handleSair}>
              Sair
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
