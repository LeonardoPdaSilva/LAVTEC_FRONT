import "./Button.css";

/**
 * Botão reutilizável.
 * variant: "primary" | "secondary" | "outline"
 * loading: exibe spinner e desabilita o botão
 */
function Button({
  children,
  type = "button",
  variant = "primary",
  loading = false,
  disabled = false,
  onClick,
  fullWidth = true,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`btn btn--${variant} ${fullWidth ? "btn--full" : ""}`}
    >
      {loading ? <span className="btn__spinner" /> : children}
    </button>
  );
}

export default Button;
