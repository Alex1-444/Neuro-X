"use client";

import { memo, useEffect, useState } from "react";
import { Clock, Gauge, Share2, Bookmark, Check } from "lucide-react";
import Link from "next/link";
import { useCollections, FAVORITES_ID } from "@/context/collectionContext";
import { useToast } from "@/context/ToastContext";
import styles from "./SessionCard.module.css";

const PLACEHOLDER = "/imagesWebp/placeholder.webp";

const toWebp = (src) =>
  typeof src === "string"
    ? src
        .replace(/^\/images\//, "/imagesWebp/")
        .replace(/\.(jpg|jpeg|png)$/i, ".webp")
    : null;

const SessionCard = memo(function SessionCard({
  session,
  onOpenModal,
  removeFromCollectionId = null, // 👈 si viene, el check elimina de esa colección
  addToCollectionId = null, // 👈 si viene, el bookmark agrega a esa colección
  onRemoved,
  onSaved,
}) {
  const { collections, toggleSessionInCollection } = useCollections();
  const { showToast } = useToast();

  // ✅ Evita mismatch de hidratación
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const imgSrc = session.thumbnail || session.img;
  const imgRel = typeof imgSrc === "string" ? imgSrc : null;
  const imgWebpSrc = toWebp(imgRel);

  const isSessionSaved =
    mounted &&
    collections.some((col) => col.savedSessions?.includes(session.id));

  const handleBookmarkClick = (e) => {
    e.preventDefault();
    e.stopPropagation();

    // ===== MODO ELIMINAR (página de colección, sesión ya guardada) =====
    if (isSessionSaved && removeFromCollectionId) {
      toggleSessionInCollection(removeFromCollectionId, session.id);
      showToast("Se eliminó de la colección", "remove", {
        link: `/collections/${removeFromCollectionId}`,
      });
      onRemoved?.(session.id);
      return;
    }

    // ===== MODO AGREGAR A COLECCIÓN ESPECÍFICA (recomendaciones) =====
    if (addToCollectionId) {
      toggleSessionInCollection(addToCollectionId, session.id);
      showToast("Se agregó a la colección", "save", {
        link: `/collections/${addToCollectionId}`,
      });
      onSaved?.(session.id);
      return;
    }

    // ===== COMPORTAMIENTO POR DEFECTO: Favoritos / modal =====
    if (!isSessionSaved) {
      toggleSessionInCollection(FAVORITES_ID, session.id);
      showToast("Se guardó en Favoritos", "save", {
        link: `/collections/${FAVORITES_ID}`,
      });
      onSaved?.(session.id);
      return;
    }

    // ===== SEGUNDO CLICK: abrir modal =====
    const rect = e.currentTarget.getBoundingClientRect();
    const modalWidth = 270;
    const modalHeight = 420;
    const viewportHeight = window.innerHeight;

    let x = rect.left - modalWidth - 24;
    if (x < 10) {
      x = rect.right + 24;
    }

    let y = rect.top - modalHeight - 40;
    if (y < 10) {
      y = 10;
    }
    if (y + modalHeight > viewportHeight - 10) {
      y = viewportHeight - modalHeight - 10;
    }

    onOpenModal({
      x,
      y,
      sessionId: session.id,
      sessionName: session.title,
    });
  };

  const handleShareClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <Link href={`/sessions/${session.id}`} className={styles.card}>
      <div className={styles.cardMedia}>
        <picture className={styles.cardPicture}>
          {imgWebpSrc ? <source srcSet={imgWebpSrc} type="image/webp" /> : null}
          <img
            src={imgRel || PLACEHOLDER}
            alt={session.title}
            className={styles.cardImage}
            loading="lazy"
            decoding="async"
            suppressHydrationWarning
          />
        </picture>
      </div>

      <div className={styles.cardTopBar}>
        <div className={styles.metaLeft}>
          <span className={styles.metaItem}>
            <Clock size={14} className={styles.metaIcon} />
            {session.duration}
          </span>

          <span className={styles.metaDot}>•</span>

          <span className={styles.metaItem}>
            <Gauge size={14} className={styles.metaIcon} />
            {session.difficulty}
          </span>
        </div>

        <div className={styles.metaRight}>
          <button
            type="button"
            className={styles.iconCircle}
            aria-label="Guardar sesión"
            onClick={handleBookmarkClick}
          >
            <span
              key={isSessionSaved ? "saved" : "unsaved"}
              className={styles.bookmarkIconWrapper}
            >
              {isSessionSaved ? (
                <Check size={20} strokeWidth={2.3} color="#1ed760" />
              ) : (
                <Bookmark size={20} strokeWidth={1.7} />
              )}
            </span>
          </button>

          <button
            type="button"
            className={styles.iconCircle}
            aria-label="Compartir"
            onClick={handleShareClick}
          >
            <Share2 size={20} className={styles.iconLucide} />
          </button>
        </div>
      </div>

      <h2 className={styles.cardTitle}>{session.title}</h2>
      <p className={styles.cardDescription}>{session.fullDescription}</p>
    </Link>
  );
});

export default SessionCard;
