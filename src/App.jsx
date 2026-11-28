
import { useLayoutEffect } from "react";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Productos from "./pages/Productos";
import DetalleProducto from "./pages/DetalleProducto";
import Contacto from "./pages/Contacto";
import DatosCliente from "./pages/DatosCliente";
import Carrito from "./pages/Carrito";
import NotFound from "./pages/NotFound";

import Login from "./admin/pages/Login";
import AdminRoutes from "./admin/routes/AdminRoutes";

import LoginCliente from "./pages/LoginCliente";
import RegistroCliente from "./pages/RegistroCliente";
import MisPedidos from "./pages/MisPedidos";

// =====================================================
// ESTRUCTURA DE LA TIENDA PÚBLICA
// =====================================================

function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      <Navbar />

      <main className="flex-grow">

        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/productos" element={<Productos />} />

          <Route
            path="/productos/:id"
            element={<DetalleProducto />}
          />

          <Route path="/contacto" element={<Contacto />} />

          <Route
            path="/datos-cliente"
            element={<DatosCliente />}
          />

          <Route path="/carrito" element={<Carrito />} />

          <Route
            path="/login-cliente"
            element={<LoginCliente />}
          />

          <Route
            path="/registro-cliente"
            element={<RegistroCliente />}
          />

          <Route
            path="/mis-pedidos"
            element={<MisPedidos />}
          />

          <Route path="*" element={<NotFound />} />

        </Routes>

      </main>

      <Footer />

    </div>
  );
}

// =====================================================
// SELECCIÓN DE RUTAS SEGÚN TIPO DE USUARIO
// =====================================================

function AppContent() {
  const location = useLocation();

  const isAdmin = location.pathname.startsWith("/admin");

  // Al cambiar de ruta, mostrar la nueva página desde arriba.
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  if (isAdmin) {
    return (
      <Routes>

        <Route
          path="/admin/login"
          element={<Login />}
        />

        <Route
          path="/admin/*"
          element={<AdminRoutes />}
        />

      </Routes>
    );
  }

  return <PublicLayout />;
}

// =====================================================
// APLICACIÓN PRINCIPAL
// =====================================================

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;


