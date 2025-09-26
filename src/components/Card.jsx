export default function Card({ icono, titulo, descripcion, color }) {
  return (
    <div className={`card shadow-sm text-center ${color}`}>
      <div className="card-body">
        <div className="fs-1 mb-3">{icono}</div>
        <h5 className="card-title">{titulo}</h5>
        <p className="card-text">{descripcion}</p>
      </div>
    </div>
  );
}
