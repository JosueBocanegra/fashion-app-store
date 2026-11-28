import { useEffect, useState } from "react";
import {
  X,
  ZoomIn,
  ZoomOut,
  ShoppingBag,
} from "lucide-react";

const ImageModal = ({
  isOpen,
  onClose,
  imagen,
  nombre,
  categoria,
  precio,
  descuento,
  oferta,
}) => {
  const [zoomed, setZoomed] = useState(false);

  // =====================================================
  // TECLA ESC Y BLOQUEO DEL SCROLL
  // =====================================================
  useEffect(() => {
    if (!isOpen) {
      setZoomed(false);
      return;
    }

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "unset";

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // =====================================================
  // PRECIO CON DESCUENTO
  // =====================================================
  const precioFinal =
    oferta && descuento
      ? precio - (precio * descuento) / 100
      : precio;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#292522]/80 p-4 backdrop-blur-sm transition-all duration-300 animate-[fadeIn_0.2s_ease] sm:p-6"
      onClick={onClose}
    >

      {/* CERRAR */}
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 hover:text-[#D8C5A5] sm:right-6 sm:top-6"
        title="Cerrar (Esc)"
        aria-label="Cerrar modal"
      >
        <X size={22} />
      </button>

      {/* ZOOM */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setZoomed((actual) => !actual);
        }}
        className="absolute right-[70px] top-4 z-20 hidden h-11 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 text-xs font-medium text-white transition-colors hover:bg-white/20 sm:right-[82px] sm:top-6 sm:flex"
        title={zoomed ? "Reducir imagen" : "Ampliar zoom"}
        aria-label={zoomed ? "Reducir imagen" : "Ampliar zoom"}
      >
        {zoomed ? (
          <ZoomOut size={18} />
        ) : (
          <ZoomIn size={18} />
        )}

        {zoomed ? "Reducir" : "Zoom"}
      </button>

      {/* CONTENEDOR PRINCIPAL */}
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#D8CFC4] bg-[#F5F1EB] shadow-2xl sm:rounded-[24px]"
        onClick={(e) => e.stopPropagation()}
      >

        {/* CABECERA */}
        <div className="flex w-full items-center justify-between gap-4 border-b border-[#D8CFC4] bg-[#EAE2D8] px-4 py-4 sm:px-6">

          <div className="flex min-w-0 items-center gap-3">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#702D40]/10 text-[#702D40]">
              <ShoppingBag size={19} />
            </div>

            <div className="min-w-0">
              <h3 className="line-clamp-1 text-sm font-semibold text-[#292522] sm:text-base">
                {nombre || "Detalle del producto"}
              </h3>

              {categoria && (
                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#827970]">
                  {categoria}
                </p>
              )}
            </div>

          </div>

          {precio !== undefined && precio !== null && (
            <div className="shrink-0 text-right">

              {oferta && descuento ? (
                <>
                  <p className="text-[10px] text-[#827970] line-through">
                    S/{Number(precio).toFixed(2)}
                  </p>

                  <p className="text-base font-bold text-[#702D40] sm:text-lg">
                    S/{Number(precioFinal).toFixed(2)}
                  </p>
                </>
              ) : (
                <p className="text-base font-bold text-[#292522] sm:text-lg">
                  S/{Number(precio).toFixed(2)}
                </p>
              )}

            </div>
          )}

        </div>

        {/* IMAGEN */}
        <div
          className={`flex min-h-[280px] max-h-[68vh] w-full flex-1 items-center justify-center overflow-auto bg-[#F5F1EB] p-4 select-none sm:p-7 ${
            zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
          }`}
          onClick={() => setZoomed((actual) => !actual)}
        >

          <img
            src={imagen}
            alt={nombre}
            draggable="false"
            className={`rounded-lg object-contain transition-all duration-300 ${
              zoomed
                ? "max-h-none max-w-none scale-150 shadow-xl"
                : "max-h-[60vh] max-w-full"
            }`}
            onError={(e) => {
              e.currentTarget.onerror = null;

              e.currentTarget.src =
                "https://via.placeholder.com/600x450/F5F1EB/827970?text=Fashion+Store";
            }}
          />

        </div>

        {/* PIE DEL MODAL */}
        <div className="flex w-full items-center justify-between gap-3 border-t border-[#D8CFC4] bg-[#EAE2D8] px-4 py-3 text-[10px] text-[#827970] sm:px-6">

          <span>
            Haz clic sobre la imagen para alternar el zoom.
          </span>

          <span className="hidden font-medium sm:inline">
            Presiona ESC para salir
          </span>

        </div>

      </div>
    </div>
  );
};

export default ImageModal;


