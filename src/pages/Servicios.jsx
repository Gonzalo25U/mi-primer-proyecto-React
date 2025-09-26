import Hero from "../components/Hero";
import Card from "../components/Card";
import Button from "../components/Button";

export default function Servicios() {
  const servicios = [
    { icono: "💻", titulo: "Desarrollo Web", descripcion: "Sitios modernos y responsivos", color: "" },
    { icono: "📱", titulo: "Apps Móviles", descripcion: "Aplicaciones iOS y Android", color: "" },
    { icono: "🎨", titulo: "Diseño UI/UX", descripcion: "Interfaces atractivas", color: "" },
    { icono: "☁️", titulo: "Cloud", descripcion: "Soluciones en la nube", color: "" },
    { icono: "🔒", titulo: "Ciberseguridad", descripcion: "Protección avanzada", color: "" },
    { icono: "📊", titulo: "Analítica", descripcion: "Datos e insights", color: "" },
  ];

  return (
    <>
      <Hero
        titulo="Nuestros Servicios"
        descripcion="Conoce lo que ofrecemos para impulsar tu negocio"
        imagen="https://midias-blog-mkt.s3.amazonaws.com/uploads/2022/03/ESM-scaled.jpg"
      />

      <div className="container my-5">
        <div className="row g-4">
          {servicios.map((s, i) => (
            <div className="col-md-4" key={i}>
              <Card {...s} />
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <Button texto="Contáctanos" color="btn-primary" tamaño="lg" enlace="/nosotros" />
        </div>
      </div>
    </>
  );
}
