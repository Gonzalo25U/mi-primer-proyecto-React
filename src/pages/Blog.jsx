import Hero from "../components/Hero";
import Card from "../components/Card";
import Button from "../components/Button";

export default function Blog() {
  const articulos = [
    { icono: "📰", titulo: "Artículo 1", descripcion: "Descripción breve del artículo", color: "" },
    { icono: "✍️", titulo: "Artículo 2", descripcion: "Descripción breve del artículo", color: "" },
    { icono: "📖", titulo: "Artículo 3", descripcion: "Descripción breve del artículo", color: "" },
  ];

  return (
    <>
      <Hero
        titulo="Bienvenido a nuestro Blog"
        descripcion="Explora artículos y novedades sobre tecnología, diseño y más."
        imagen="https://static-blog.siteground.com/wp-content/uploads/sites/4/2022/02/what-is-a-blog-1200x600-1.jpeg"
      />

      <div className="container my-5">
        <h2 className="text-center mb-4">Últimos artículos</h2>
        <div className="row g-4">
          {articulos.map((a, i) => (
            <div className="col-md-4" key={i}>
              <Card {...a} />
              <div className="text-center mt-3">
                <Button
                  texto="Leer más"
                  color="btn-outline-primary"
                  tamaño="md"
                  enlace="#"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
