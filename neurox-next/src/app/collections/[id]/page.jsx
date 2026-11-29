"use client";

import { Plus, Pencil } from "lucide-react";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useCollections } from "@/context/collectionContext";
import { getSessionById, allSessions } from "@/data/allSessions";
import { useDominantColor } from "@/hooks/useDominantColor";
import SessionCard from "@/components/sessions/SessionCard";
import EditCollectionModal from "@/components/modals/EditCollectionModal";
import styles from "./page.module.css";

export default function CollectionPage() {
  const { id } = useParams();
  const { collections, updateCollectionImg } = useCollections();

  const collection = collections.find((col) => String(col.id) === id);

  // Color dominante de la imagen de la colección
  const dominantColor = useDominantColor(collection?.img, "rgb(30, 30, 30)");

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const [addedRecommendedIds, setAddedRecommendedIds] = useState([]);

  // Ref del input de archivo
  const fileInputRef = useRef(null);

  // Abre el selector de archivos
  const handleImageClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const [showsticky, setShowSticky] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    if (!headerRef.current) return;

    const el = headerRef.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowSticky(!entry.isIntersecting);
      },
      {
        threshold: 0.01,
      },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Procesa la imagen elegida
  const handleFileChange = useCallback(
    (e) => {
      const file = e.target.files?.[0];
      if (!file) return;

      if (!file.type.startsWith("image/")) {
        alert("Por favor selecciona un archivo de imagen.");
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result;
        updateCollectionImg(collection.id, dataUrl);

        // Resetea el input para poder subir la misma imagen otra vez
        if (fileInputRef.current) fileInputRef.current.value = "";
      };
      reader.readAsDataURL(file);
    },
    [collection?.id, updateCollectionImg],
  );

  const user = {
    avatarUrl: "/avatar-default.webp",
    number: 7,
  };

  if (!collection) {
    return (
      <div className={styles.notFound}>
        <h1>Colección no encontrada</h1>
        <Link href="/">Volver al inicio</Link>
      </div>
    );
  }

  // ¿Es la colección de Favoritos?
  const isFavorites = Boolean(collection.isFavorites);

  const savedSessions = collection.savedSessions
    .map((sessionId) => getSessionById(sessionId))
    .filter(Boolean);

  const recommendedSessions = allSessions
    .filter(
      (session) =>
        !collection.savedSessions.includes(session.id) &&
        !addedRecommendedIds.includes(session.id),
    )
    .slice(0, 6);

  const handleRecommendedAdded = useCallback((sessionId) => {
    setAddedRecommendedIds((prev) => [...prev, sessionId]);
  }, []);

  return (
    <main className={styles.page}>
      <header
        ref={headerRef}
        className={styles.header}
        style={{ "--dominant-color": dominantColor }}
      >
        <div className={styles.headerPicture}>
          <img
            key={collection.img}
            src={collection.img}
            alt={collection.name}
            className={styles.headerImage}
            decoding="async"
            suppressHydrationWarning
          />

          {/* Overlay SOLO si NO es Favoritos */}
          {!isFavorites && (
            <>
              <div
                className={styles.headerImageOverlay}
                onClick={handleImageClick}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") handleImageClick();
                }}
                aria-label="Elegir foto de la colección"
              >
                <Pencil size={48} strokeWidth={1.7} />
                <p className={styles.textOverlay}>Elegir Foto</p>
              </div>

              {/* Input de archivo OCULTO */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                hidden
              />
            </>
          )}
        </div>

        <div className={styles.headerOverlay}>
          <h1 className={styles.headerTitle}>{collection.name}</h1>

          {/* Descripción SOLO si NO es Favoritos */}
          {!isFavorites && collection.description && (
            <p className={styles.headerDescription}>{collection.description}</p>
          )}

          <div className={styles.userBlock}>
            <picture className={styles.userAvatarPicture}>
              <source
                srcSet={user.avatarUrl.replace(/\.(jpg|jpeg|png)$/i, ".webp")}
                type="image/webp"
              />
              <img
                src={user.avatarUrl}
                alt="Usuario"
                className={styles.userAvatar}
                loading="lazy"
              />
            </picture>

            <span className={styles.userName}>AlexDey</span>
            <span className={styles.dot}>•</span>
            <span className={styles.sessionsCount}>
              {savedSessions.length}{" "}
              {savedSessions.length === 1 ? "sesión" : "sesiones"}
            </span>
          </div>
        </div>
      </header>

      {/* ===== Sticky bar ===== */}
      <div
        className={styles.stickyBar}
        data-visible={showsticky ? "true" : "false"}
        style={{ "--dominant-color": dominantColor }}
      >
        <div className={styles.stickyLeft}>
          <img
            src={collection.img}
            alt={collection.name}
            className={styles.stickyImg}
            decoding="async"
            suppressHydrationWarning
          />
          <span className={styles.stickyName}>{collection.name}</span>
        </div>
      </div>

      <div className={styles.empty}>
        <Link href="/" className={styles.exploreLink}>
          <Plus size={22} strokeWidth={1.6} />
          Agregar sesiones
        </Link>

        {/* Botón "Editar Información" SOLO si NO es Favoritos */}
        {!isFavorites && (
          <button
            className={styles.exploreLink2}
            onClick={() => setIsEditModalOpen(true)}
          >
            <Pencil size={22} strokeWidth={1.6} />
            Editar Información
          </button>
        )}
      </div>

      {savedSessions.length > 0 && (
        <div className={styles.grid}>
          {savedSessions.map((session) => (
            <SessionCard
              key={session.id}
              session={session}
              removeFromCollectionId={collection.id}
            />
          ))}
        </div>
      )}

      {recommendedSessions.length > 0 && (
        <section className={styles.recommendations}>
          <h2 className={styles.recommendationsTitle}>
            Recomendaciones para ti
          </h2>

          <div className={styles.recommendationsGrid}>
            {recommendedSessions.map((session) => (
              <SessionCard
                key={session.id}
                session={session}
                addToCollectionId={collection.id}
                onSaved={() => handleRecommendedAdded(session.id)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Modal SOLO se renderiza si NO es Favoritos */}
      {!isFavorites && (
        <EditCollectionModal
          isOpen={isEditModalOpen}
          collection={collection}
          onClose={() => setIsEditModalOpen(false)}
        />
      )}
    </main>
  );
}
