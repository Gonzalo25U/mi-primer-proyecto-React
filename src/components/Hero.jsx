export default function Hero({ titulo, descripcion, imagen }) {
  return (
    <section
      className="d-flex align-items-center justify-content-center text-center text-white"
      style={{
        height: "60vh",
        backgroundImage: `url(${imagen})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="bg-dark bg-opacity-50 p-4 rounded">
        <h1 className="display-4 fw-bold">{titulo}</h1>
        <p className="lead">{descripcion}</p>
      </div>
    </section>
  );
}
