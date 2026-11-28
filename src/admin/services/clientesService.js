const API_URL = 'http://localhost:3001/clientes';
const API_VENTAS = 'http://localhost:3001/ventas';

export const clientesService = {
  async obtenerClientes() {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Error al obtener los clientes');
    return await response.json();
  },

  async crearCliente(cliente) {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cliente),
    });
    if (!response.ok) throw new Error('Error al crear el cliente');
    return await response.json();
  },

  async actualizarCliente(id, cliente) {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cliente),
    });
    if (!response.ok) throw new Error('Error al actualizar el cliente');
    return await response.json();
  },

  async contarVentasCliente(id) {
    const response = await fetch(
      `${API_VENTAS}?clienteId=${encodeURIComponent(String(id))}`
    );
    if (!response.ok) throw new Error('Error al consultar las ventas del cliente');
    const ventas = await response.json();
    return Array.isArray(ventas) ? ventas.length : 0;
  },

  async eliminarCliente(id) {
    const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!response.ok) throw new Error('Error al eliminar el cliente');
    return true;
  },
};