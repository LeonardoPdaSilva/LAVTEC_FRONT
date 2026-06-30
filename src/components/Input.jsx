import "./Input.css";

/**
 * Campo de input reutilizável com label e ícone opcional.
 */
function Input({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  icon,
  required = false,
  as = "input",
  rows = 4,
}) {
  return (
    <div className="input-group">
      {label && (
        <label className="input-group__label" htmlFor={name}>
          {label}
        </label>
      )}
      <div className="input-group__wrapper">
        {icon && <span className="input-group__icon">{icon}</span>}
        {as === "textarea" ? (
          <textarea
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            rows={rows}
            className="input-group__field input-group__field--textarea"
          />
        ) : (
          <input
            id={name}
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            className="input-group__field"
          />
        )}
      </div>
    </div>
  );
}

export default Input;
