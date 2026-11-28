import { createContext, useCallback, useContext, useEffect, useState } from "react";

const API_PRODUCTOS = "http://localhost:3001/productos";

const CarritoContext = createContext();

export const CarritoProvider = ({ children }) => {
  const [carrito, setCarrito] = useState(() => {
    const carritoGuardado = localStorage.getItem("carrito");
    return carritoGuardado ? JSON.parse(carritoGuardado) : [];
  });

  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
  }, [carrito]);

  const [avisoCarrito, setAvisoCarrito] = useState("");

  const calcularPrecio = (producto) => {
    if (producto.oferta && producto.descuento) {
      return producto.precio - (producto.precio * producto.descuento) / 100;
    }

    return producto.precio;
  };

  const sincronizarCarrito = useCallback(async () => {
    let productos;

    try {
      const respuesta = await fetch(API_PRODUCTOS);
      if (!respuesta.ok) return;
      productos = await respuesta.json();
    } catch {
      return;
    }

    if (!Array.isArray(productos)) return;

    setCarrito((carritoActual) => {
      const cambios = [];

      const actualizado = carritoActual.flatMap((item) => {
        const producto = productos.find(
          (p) => String(p.id) === String(item.id)
        );

        if (!producto || Number(producto.stock) <= 0) {
          cambios.push(`${item.nombre} ya no está disponible y se quitó del carrito.`);
          return [];
        }

        const precioFinal = calcularPrecio(producto);
        const stock = Number(producto.stock);
        const cantidad = Math.min(item.cantidad, stock);

        if (precioFinal !== item.precioFinal) {
          cambios.push(`El precio de ${producto.nombre} se actualizó.`);
        }

        if (cantidad !== item.cantidad) {
          cambios.push(`Solo quedan ${stock} unidades de ${producto.nombre}.`);
        }

        return [{ ...item, ...producto, cantidad, precioFinal }];
      });

      setAvisoCarrito(cambios.join(" "));

      return actualizado;
    });
  }, []);

  useEffect(() => {
    sincronizarCarrito();
  }, [sincronizarCarrito]);

  const agregarAlCarrito = (producto) => {
    setCarrito((carritoActual) => {
      const productoExistente = carritoActual.find(
        (item) => item.id === producto.id
      );

      if (productoExistente) {
        return carritoActual.map((item) =>
          item.id === producto.id
            ? {
                ...item,
                cantidad: Math.min(item.cantidad + 1, Number(item.stock)),
              }
            : item
        );
      }

      return [
        ...carritoActual,
        {
          ...producto,
          cantidad: 1,
          precioFinal: calcularPrecio(producto),
        },
      ];
    });
  };

  const eliminarDelCarrito = (id) => {
    setCarrito((carritoActual) =>
      carritoActual.filter((item) => item.id !== id)
    );
  };

  const cambiarCantidad = (id, nuevaCantidad) => {
    setCarrito((carritoActual) =>
      carritoActual.map((item) => {
        if (item.id !== id) return item;

        const cantidad = Math.max(
          1,
          Math.min(nuevaCantidad, Number(item.stock))
        );

        return {
          ...item,
          cantidad,
        };
      })
    );
  };

  const vaciarCarrito = () => {
    setCarrito([]);
  };

  const cantidadProductos = carrito.reduce(
    (total, item) => total + item.cantidad,
    0
  );

  const totalCarrito = carrito.reduce(
    (total, item) => total + item.precioFinal * item.cantidad,
    0
  );

  return (
    <CarritoContext.Provider
      value={{
        carrito,
        agregarAlCarrito,
        eliminarDelCarrito,
        cambiarCantidad,
        vaciarCarrito,
        cantidadProductos,
        totalCarrito,
        sincronizarCarrito,
        avisoCarrito,
        limpiarAvisoCarrito: () => setAvisoCarrito(""),
      }}
    >
      {children}
    </CarritoContext.Provider>
  );
};

export const useCarrito = () => {
  const context = useContext(CarritoContext);

  if (!context) {
    throw new Error(
      "useCarrito debe utilizarse dentro de CarritoProvider"
    );
  }

  return context;
};