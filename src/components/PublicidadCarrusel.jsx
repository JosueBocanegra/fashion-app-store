
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { publicidadService } from "../services/publicidadService";

const resolverRutaImagen = (imagen) => {
  if (!imagen) return "";

  if (/^(https?:\/\/|data:|blob:)/i.test(imagen)) {
    return imagen;
  }

  return `/${imagen.replace(/^\/+/, "")}`;
};

// Solo permite destinos internos de la tienda.
const obtenerDestinoInterno = (destino) => {
  if (typeof destino !== "string") return "";

  const ruta = destino.trim();

  if (!ruta.startsWith("/") || ruta.startsWith("//")) {
    return "";
  }

  return ruta;
};

const PublicidadCarrusel = () => {
  const [publicidades, setPublicidades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [indiceActual, setIndiceActual] = useState(0);
  const [pausado, setPausado] = useState(false);

  // =====================================================
  // CARGAR PUBLICIDADES
  // =====================================================

  useEffect(() => {
    let componenteActivo = true;

    const cargarPublicidades = async () => {
      try {
        const data = await publicidadService.obtenerPublicidad();

        if (componenteActivo) {
          setPublicidades(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        console.error("Error al cargar las publicidades:", error);
      } finally {
        if (componenteActivo) {
          setLoading(false);
        }
      }
    };

    cargarPublicidades();

    return () => {
      componenteActivo = false;
    };
  }, []);

  // =====================================================
  // FILTRAR PUBLICIDADES ACTIVAS
  // =====================================================

  const publicidadesVisibles = useMemo(
    () =>
      publicidades.filter(
        (publicidad) =>
          Boolean(publicidad.estado) &&
          Boolean(publicidad.imagen)
      ),
    [publicidades]
  );

  // =====================================================
  // CONTROLAR ÍNDICE ACTUAL
  // =====================================================

  useEffect(() => {
    setIndiceActual((actual) =>
      publicidadesVisibles.length === 0
        ? 0
        : Math.min(actual, publicidadesVisibles.length - 1)
    );
  }, [publicidadesVisibles.length]);

  // =====================================================
  // ROTACIÓN AUTOMÁTICA
  // =====================================================

  useEffect(() => {
    if (publicidadesVisibles.length <= 1 || pausado) {
      return;
    }

    const intervalo = window.setInterval(() => {
      setIndiceActual(
        (actual) => (actual + 1) % publicidadesVisibles.length
      );
    }, 5000);

    return () => window.clearInterval(intervalo);
  }, [publicidadesVisibles.length, pausado]);

  // =====================================================
  // NAVEGACIÓN MANUAL
  // =====================================================

  const mostrarAnterior = () => {
    setIndiceActual((actual) =>
      actual === 0
        ? publicidadesVisibles.length - 1
        : actual - 1
    );
  };

  const mostrarSiguiente = () => {
    setIndiceActual(
      (actual) => (actual + 1) % publicidadesVisibles.length
    );
  };

  // =====================================================
  // ESTADOS DE CARGA
  // =====================================================

  if (loading || publicidadesVisibles.length === 0) {
    return null;
  }

  const publicidadActual = publicidadesVisibles[indiceActual];

  const imagenActual = resolverRutaImagen(
    publicidadActual.imagen
  );

  const destinoActual = obtenerDestinoInterno(
    publicidadActual.enlace
  );

  const nombrePublicidad =
    publicidadActual.titulo ||
    publicidadActual.descripcion ||
    "Publicidad de Fashion Store";

  // =====================================================
  // RENDERIZADO
  // =====================================================

  return (
    <section
      aria-label="Publicidades de Fashion Store"
      aria-roledescription="carrusel"
      className="relative mb-10 group"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocusCapture={() => setPausado(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setPausado(false);
        }
      }}
    >
      <div
        className="
          relative w-full h-[220px] sm:h-[300px] lg:h-[380px]
          overflow-hidden rounded-3xl shadow-xl bg-[#F5F1EB]
          flex items-center justify-center
        "
      >
        {/* FONDO AMPLIADO PARA RELLENAR LOS LATERALES */}
        <img
          key={`fondo-${publicidadActual.id}`}
          src={imagenActual}
          alt=""
          aria-hidden="true"
          className="
            absolute inset-0 h-full w-full
            object-cover scale-110 blur-2xl
            opacity-50
          "
          draggable="false"
        />

        <div className="absolute inset-0 bg-[#292522]/10" />

        {/* IMAGEN PRINCIPAL Y REDIRECCIÓN */}
        {destinoActual ? (
          <Link
            to={destinoActual}
            aria-label={`Ver contenido de ${nombrePublicidad}`}
            title="Ver contenido"
            className="
              absolute inset-0 z-10 block cursor-pointer
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-inset
              focus-visible:ring-[#D8C5A5]
            "
          >
            <img
              key={publicidadActual.id}
              src={imagenActual}
              alt=""
              className="h-full w-full object-contain"
              draggable="false"
            />
          </Link>
        ) : (
          <img
            key={publicidadActual.id}
            src={imagenActual}
            alt={nombrePublicidad}
            className="
              relative z-10 h-full w-full
              object-contain cursor-default
            "
            draggable="false"
          />
        )}

        {/* CONTROLES DE NAVEGACIÓN */}
        {publicidadesVisibles.length > 1 && (
          <>
            <button
              type="button"
              onClick={mostrarAnterior}
              aria-label="Publicidad anterior"
              className="
                absolute left-3 sm:left-5 top-1/2 z-20
                -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12
                rounded-full bg-black/40 text-white
                flex items-center justify-center
                hover:bg-black/65 transition-colors
                cursor-pointer
              "
            >
              <ChevronLeft size={24} />
            </button>

            <button
              type="button"
              onClick={mostrarSiguiente}
              aria-label="Publicidad siguiente"
              className="
                absolute right-3 sm:right-5 top-1/2 z-20
                -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12
                rounded-full bg-black/40 text-white
                flex items-center justify-center
                hover:bg-black/65 transition-colors
                cursor-pointer
              "
            >
              <ChevronRight size={24} />
            </button>

            {/* INDICADORES */}
            <div
              className="
                absolute bottom-4 left-0 right-0 z-20
                flex justify-center items-center gap-2
              "
            >
              {publicidadesVisibles.map((publicidad, index) => (
                <button
                  key={publicidad.id}
                  type="button"
                  onClick={() => setIndiceActual(index)}
                  aria-label={`Mostrar publicidad ${index + 1}`}
                  aria-current={
                    indiceActual === index ? "true" : undefined
                  }
                  className={`
                    h-2.5 rounded-full transition-all cursor-pointer
                    ${
                      indiceActual === index
                        ? "w-7 bg-white"
                        : "w-2.5 bg-white/60 hover:bg-white"
                    }
                  `}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default PublicidadCarrusel;


