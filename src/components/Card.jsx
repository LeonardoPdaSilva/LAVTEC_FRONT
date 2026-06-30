import "./Card.css";

/**
 * Card reutilizável com sombra e cantos arredondados.
 */
function Card({ children, className = "" }) {
  return <div className={`card ${className}`}>{children}</div>;
}

export default Card;
