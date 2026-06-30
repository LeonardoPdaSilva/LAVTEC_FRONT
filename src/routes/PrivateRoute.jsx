import { Navigate } from "react-router-dom";

/**
 * Bloqueia o acesso a páginas que exigem usuário autenticado,
 * redirecionando para o login caso não exista id_usuario salvo.
 */
function PrivateRoute({ children }) {
  const logado = Boolean(localStorage.getItem("id_usuario"));
  return logado ? children : <Navigate to="/" replace />;
}

export default PrivateRoute;
