import React from "react";

function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-auto">
      <div className="container">
        <div className="row">
          {/* Columna 1 */}
          <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
            <h5>Web Con React</h5>
            <small>©2025 MiWeb hecha con 💖 y React por Fulanito</small>
          </div>

          {/* Columna 2: Redes sociales */}
          <div className="col-md-6 text-center text-md-end">
            <h6>Sígueme</h6>
            <a href="https://twitter.com" className="text-light me-2">
              <i className="bi bi-twitter"></i>
            </a>
            <a href="https://facebook.com" className="text-light me-2">
              <i className="bi bi-facebook"></i>
            </a>
            <a href="https://github.com" className="text-light">
              <i className="bi bi-github"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
