import {
  continueWatching,
  popularCarousel,
  neurocienciaCarousel,
  biologiaCarousel,
  astronomiaCarousel,
} from "./CarouselsData";

// Unimos todos los carruseles en un solo array
const rawSessions = [
  ...popularCarousel,
  ...neurocienciaCarousel,
  ...biologiaCarousel,
  ...astronomiaCarousel,
  ...continueWatching,
];

// Eliminamos duplicados por id (una misma sesión puede aparecer en varios carruseles)
const seenIds = new Set();
export const allSessions = rawSessions.filter((session) => {
  if (seenIds.has(session.id)) return false;
  seenIds.add(session.id);
  return true;
});

// 3. Función para buscar sesiones dinámicas
// Nota: Excluimos intencionalmente 'continueWatching' para evitar errores de ruta
export function getSessionById(id) {
  return allSessions.find((session) => session.id === Number(id));
}
