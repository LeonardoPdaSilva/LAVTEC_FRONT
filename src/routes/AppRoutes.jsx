import { Routes, Route } from "react-router-dom";
import Header from "../components/Header.jsx";
import Login from "../pages/Login.jsx";
import Cadastro from "../pages/Cadastro.jsx";
import EspecificacoesMaquina from "../pages/EspecificacoesMaquina.jsx";
import ConfirmacaoAtendimento from "../pages/ConfirmacaoAtendimento.jsx";
import PrivateRoute from "./PrivateRoute.jsx";

function AppRoutes() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route
          path="/especificacoes"
          element={
            <PrivateRoute>
              <EspecificacoesMaquina />
            </PrivateRoute>
          }
        />
        <Route
          path="/confirmacao"
          element={
            <PrivateRoute>
              <ConfirmacaoAtendimento />
            </PrivateRoute>
          }
        />
      </Routes>
    </>
  );
}

export default AppRoutes;
