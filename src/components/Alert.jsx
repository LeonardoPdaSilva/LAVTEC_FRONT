import "./Alert.css";

/**
 * Alerta reutilizável para mensagens de sucesso ou erro.
 * type: "error" | "success"
 */
function Alert({ type = "error", message }) {
  if (!message) return null;

  return (
    <div className={`alert alert--${type}`}>
      <span className="alert__icon">{type === "success" ? "✓" : "⚠"}</span>
      <span>{message}</span>
    </div>
  );
}

export default Alert;
