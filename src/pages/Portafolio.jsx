import Hero from "../components/Hero";
import Card from "../components/Card";

export default function Portafolio() {
  const proyectos = [
    { icono: "📷", titulo: "Proyecto 1", descripcion: "Descripción breve", color: "bg-indigo-100" },
    { icono: "🎬", titulo: "Proyecto 2", descripcion: "Descripción breve", color: "bg-indigo-100" },
    { icono: "🎮", titulo: "Proyecto 3", descripcion: "Descripción breve", color: "bg-indigo-100" },
  ];

  return (
    <>
      <Hero
        titulo="Mi Portafolio"
        descripcion="Algunos de mis proyectos recientes"
        imagen="https://www.webnode.com/es/blog/files/2024/04/Portfolio-featured.jpg"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-10">
        {proyectos.map((p, i) => (
          <Card key={i} {...p} />
        ))}
      </div>
    </>
  );
}
