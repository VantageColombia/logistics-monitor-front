/**
 * Capa de acceso a la API de Logistics Monitor.
 * Centraliza las llamadas HTTP para que los componentes
 * no necesiten conocer la URL ni el formato de las respuestas.
 */

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

/**
 * Lanza un error legible cuando la respuesta HTTP no es exitosa.
 */
async function handleResponse(response) {
  if (!response.ok) {
    throw new Error(
      `Error ${response.status} al consultar la API (${response.statusText})`
    );
  }
  return response.json();
}

/**
 * Obtiene el listado completo de servicios logísticos.
 */
export async function fetchServices() {
  const response = await fetch(`${API_URL}/api/services`);
  return handleResponse(response);
}

/**
 * Obtiene el detalle de un servicio específico por id.
 */
export async function fetchServiceById(id) {
  const response = await fetch(`${API_URL}/api/services/${id}`);
  return handleResponse(response);
}
