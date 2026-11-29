"use client";

import { createContext, useState, useContext } from "react";
import { getSessionById } from "@/data/allSessions";

const CollectionContext = createContext();

export const FAVORITES_ID = "favorites"; // <-- ID fijo para la colección de favoritos
const DEFAULT_COLLECTION_IMG = "/imagesWebp/corazon-imagen.webp";
const DEFAULT_SESSIONS_IMG = "/imagesWebp/neuroX-image.webp";

export function CollectionProvider({ children }) {
  // Empezamos con la colección favoritos predefinida y vacía
  const [collections, setCollections] = useState([
    {
      id: FAVORITES_ID,
      name: "Favoritos",
      img: DEFAULT_COLLECTION_IMG,
      span: "Tú • 0 Sesiones",
      savedSessions: [],
      isFavorites: true,
    },
  ]);

  // Función para agregar una nueva colección dinámicamente
  const addCollection = (name, initialSessionId = null) => {
    const initialSessions = initialSessionId ? [initialSessionId] : [];

    // 1. Buscamos la imagen de la sesión inicial (si existe)
    let collectionImage = DEFAULT_SESSIONS_IMG;
    if (initialSessionId) {
      const firstSession = getSessionById(initialSessionId);
      if (firstSession) {
        collectionImage = firstSession.img || firstSession.thumbnail;
      }
    }

    const sessionCount = initialSessions.length;
    const sessionWord = sessionCount === 1 ? "Sesión" : "Sesiones";

    // 2. Creamos la colección
    const newCollection = {
      id: Date.now(),
      name: name,
      img: collectionImage,
      span: `Alex Deyll • ${sessionCount} ${sessionWord}`,
      savedSessions: initialSessions,
    };

    // Agregamos la nueva colección respetando a Favoritos en el primer lugar
    setCollections((prev) => {
      const favorites = prev.find((col) => col.id === FAVORITES_ID);
      const otherCollections = prev.filter((col) => col.id !== FAVORITES_ID);

      return [favorites, newCollection, ...otherCollections];
    });
  };

  // Función para agregar/quitar sesiones de una colección
  const toggleSessionInCollection = (collectionId, sessionId) => {
    setCollections((prev) =>
      prev.map((col) => {
        // 👇 Si NO es la colección que buscamos, la devolvemos INTACTA
        if (String(col.id) !== String(collectionId)) return col;

        const hasSession = col.savedSessions.includes(sessionId);

        const updatedSessions = hasSession
          ? col.savedSessions.filter((id) => id !== sessionId) // Remover
          : [...col.savedSessions, sessionId]; // Agregar

        let updatedImg = col.img;

        // 🛡️ Favoritos conserva su imagen por defecto SIEMPRE
        // 🛡️ Si el usuario ya eligió una foto, NO la sobreescribimos
        if (col.isFavorites || col.hasCustomImg) {
          updatedImg = col.img;
        } else if (!hasSession && col.savedSessions.length === 0) {
          const firstSession = getSessionById(sessionId);
          if (firstSession) {
            updatedImg = firstSession.img || firstSession.thumbnail;
          }
        } else if (hasSession && updatedSessions.length === 0) {
          updatedImg = DEFAULT_SESSIONS_IMG;
        } else if (hasSession && updatedSessions.length > 0) {
          const newFirstSession = getSessionById(updatedSessions[0]);
          if (newFirstSession) {
            updatedImg = newFirstSession.img || newFirstSession.thumbnail;
          }
        }

        const updatedCount = updatedSessions.length;
        const updatedWord = updatedCount === 1 ? "Sesión" : "Sesiones";

        const owner = col.isFavorites ? "Tú" : "Alex Deyll";

        return {
          ...col,
          savedSessions: updatedSessions,
          img: updatedImg, // <-- Actualizamos la portada dinámicamente
          span: `${owner} • ${updatedCount} ${updatedWord}`,
        };
      }),
    );
  };

  // Actualizar SOLO la imagen de una colección
  const updateCollectionImg = (collectionId, newImg) => {
    setCollections((prev) =>
      prev.map((col) => {
        if (col.isFavorites) return col;

        return String(col.id) === String(collectionId)
          ? { ...col, img: newImg, hasCustomImg: true }
          : col;
      }),
    );
  };

  // Nueva funcion: actualizar nombre y descripcion de una colección
  const updateCollection = (collectionId, updates) => {
    setCollections((prev) =>
      prev.map((col) => {
        // 🛡️ Favoritos nunca cambia nombre ni descripción
        if (col.isFavorites) return col;

        return String(col.id) === String(collectionId)
          ? { ...col, ...updates }
          : col;
      }),
    );
  };

  return (
    <CollectionContext.Provider
      value={{
        collections,
        addCollection,
        toggleSessionInCollection,
        updateCollectionImg, // la exponemos
        updateCollection,
      }}
    >
      {children}
    </CollectionContext.Provider>
  );
}

// Hook personalizado para usar el contexto fácilmente
export const useCollections = () => useContext(CollectionContext);
