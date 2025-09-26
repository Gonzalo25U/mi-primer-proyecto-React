import logo from './logo.svg';
import './App.css';
//react-router
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
//Importar los componentes
import Navbar from './components/Navbar';
import Footer from './components/Footer';
//Importar las páginas
import Home from './pages/Home';
import About from './pages/Contactos';
import Servicios from './pages/Servicios';
import Blog from './pages/Blog';
import Portafolio from './pages/Portafolio';

function App() {
  return (
    <div className="App"> {/** Layout con flexbox */}
      <Router> {/** Habilitar la navegación */}
        <Navbar /> {/** Barra de navegación */}

        <div className="App-content"> {/** Contenido dinámico */}
          <Routes>
            <Route path='/' element={<Home />} /> {/** Ruta de Inicio */}
            <Route path='/nosotros' element={<About />} /> {/** Ruta de About */}
            <Route path='/servicios' element={<Servicios />} /> {/** Ruta de Servicios */}
            <Route path='/blog' element={<Blog />} /> {/** Ruta de Blog */}
            <Route path='/portafolio' element={<Portafolio />} /> {/** Ruta de Portafolio */}
          </Routes>
        </div>

        <Footer /> {/** Pie de página */}
      </Router>
    </div>
  );
}

export default App;
