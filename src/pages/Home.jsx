import React from "react";
import Hero from "../components/Hero";
import Card from "../components/Card";
import Button from "../components/Button";

export default function Home() {
  const tarjetas = [
    { icono: "💖", titulo: "React", descripcion: "Componentes reutilizables", color: "" },
    { icono: "🌄", titulo: "Diseño", descripcion: "Interfaces atractivas", color: "" },
    { icono: "😥", titulo: "Aprendizaje", descripcion: "Mejora continua", color: "" },
  ];

  return (
    <>
      {/** Hero principal */}
      <Hero
        titulo="Bienvenido a Nosotros"
        descripcion="Mi primera aplicación moderna"
        imagen="https://momentitochevere.wordpress.com/wp-content/uploads/2016/07/nuevo-inicio.png?w=810"
      />
      
      {/** Sección de tarjetas */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            {tarjetas.map((t, i) => (
              <div className="col-md-4" key={i}>
                <Card {...t} />
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <Button texto="Comenzar" color="btn-primary" tamaño="lg" enlace="/servicios" />
          </div>
        </div>
      </section>
    </>
  );
}
