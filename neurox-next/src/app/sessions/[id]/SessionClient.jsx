"use client";

import { useDominantColor } from "@/hooks/useDominantColor";
import {
  Play,
  Bookmark,
  Share2,
  Clock,
  Gauge,
  Brain,
  Check,
} from "lucide-react";
import { useCollections, FAVORITES_ID } from "@/context/collectionContext";
import { useToast } from "@/context/ToastContext";
import styles from "./page.module.css";

export default function SessionClient({ session }) {
  const dominantColor = useDominantColor(session.thumbnail, "#121212");

  const { collections, toggleSessionInCollection } = useCollections();
  const { showToast } = useToast();

  const favoritesCollection = collections.find(
    (col) => col.id === FAVORITES_ID,
  );
  const isSavedInFavorites = favoritesCollection?.savedSessions.includes(
    session.id,
  );

  const handleBookmarkClick = () => {
    toggleSessionInCollection(FAVORITES_ID, session.id);

    if (!isSavedInFavorites) {
      showToast("Se guardó en Favoritos", "save", {
        link: `/collections/${FAVORITES_ID}`,
        linkText: "Ver colección",
      });
    } else {
      showToast("Se quitó de favoritos", "remove");
    }
  };

  // Calculamos cuántas micro-sesiones tiene (si no tiene 'stages', asumimos que es 1 sesión única)
  const microSessionsCount = session.stages ? session.stages.length : 1;

  return (
    <main className={styles.container}>
      <div
        className={styles.backgroundGlow}
        style={{
          backgroundImage: `linear-gradient(to bottom, ${dominantColor || "#121212"} 0%, #121212 100%)`,
        }}
      />
      {/* 1. SECCIÓN DEL HERO */}
      <div className={styles.heroSection}>
        <img
          src={session.thumbnail}
          alt={session.title}
          className={styles.bgImage}
        />

        <div className={styles.content}>
          <h1 className={styles.logo}>
            Neuro<span>X</span>
          </h1>

          <div className={styles.details}>
            <h2 className={styles.title}>{session.title}</h2>

            <div className={styles.actionArea}>
              <button className={styles.startButton}>
                <Play size={22} fill="currentColor" />
                Iniciar sesión
              </button>

              <div className={styles.actionsRow}>
                <button
                  className={styles.iconButton}
                  aria-label={
                    isSavedInFavorites
                      ? "Quitar de favoritos"
                      : "Guardar en favoritos"
                  }
                  onClick={handleBookmarkClick}
                >
                  <span
                    key={isSavedInFavorites ? "saved" : "unsaved"}
                    className={styles.bookmarkIconWrapper}
                  >
                    {isSavedInFavorites ? (
                      <Check size={28} strokeWidth={2.5} color="#1ed760" />
                    ) : (
                      <Bookmark size={28} strokeWidth={1.6} />
                    )}
                  </span>
                </button>
                <button
                  className={styles.iconButton}
                  aria-label="Compartir sesión"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                >
                  <Share2 size={28} strokeWidth={1.6} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. INFORMACIÓN */}
      <div className={styles.infoSection}>
        <div className={styles.infoTopRow}>
          <ul className={styles.sessionTags}>
            <li>
              <Brain size={18} className={styles.detailIcon} />
              <span>{session.genero || "Neurociencia"}</span>
            </li>
            <li>
              <Clock size={18} className={styles.detailIcon} />
              <span>{session.duration}</span>
            </li>
            <li>
              <Gauge size={18} className={styles.detailIcon} />
              <span>{session.difficulty}</span>
            </li>
          </ul>

          <div className={styles.stageCount}>
            {microSessionsCount}{" "}
            {microSessionsCount === 1 ? "Episodio" : "Episodios"}
          </div>
        </div>

        <div className={styles.descriptionBox}>
          <p>
            {session.fullDescription ||
              session.summary ||
              "Descripción no disponible para esta sesión."}
          </p>
        </div>
      </div>

      {/* 3. RUTA DE INMERSIÓN */}
      {session.stages && session.stages.length > 0 && (
        <div className={styles.detailsContainer}>
          <div className={styles.stageMainTitle}>
            <h2>Episodios</h2>
          </div>

          <div className={styles.stagesGrid}>
            {session.stages.map((stage, index) => {
              const difficultyText = stage.difficulty || "Principiante";

              return (
                <div key={stage.title ?? index} className={styles.stageCard}>
                  <div className={styles.stageRow}>
                    <div className={styles.stageNumber}>{index + 1}</div>

                    <div className={styles.stageSideMedia}>
                      <picture>
                        {/* WebP */}
                        <source srcSet={stage.imageWebp} type="image/webp" />

                        {/* Fallback */}
                        <img
                          src={stage.image}
                          alt={stage.title ?? `Stage ${index + 1}`}
                          loading="lazy"
                        />
                      </picture>
                    </div>

                    <div className={styles.stageMain}>
                      <div className={styles.stageHeaderRow}>
                        <h3 className={styles.stageTitle}>{stage.title}</h3>

                        <div className={styles.stageRightMeta}>
                          <div className={styles.stageMetaItem}>
                            <Clock size={18} className={styles.metaIcon} />
                            <span>{stage.time}</span>
                          </div>

                          <div className={styles.stageMetaItem}>
                            <Gauge size={18} className={styles.metaIcon} />
                            <span>{difficultyText}</span>
                          </div>
                        </div>
                      </div>

                      <p className={styles.stageDescription}>
                        {stage.description}
                      </p>
                    </div>
                  </div>

                  {/* Este botón NO se blurea */}
                  <div className={styles.stageViewCta}>
                    <button type="button" className={styles.stageHoverCta}>
                      <Play
                        size={20}
                        fill="#fff"
                        className={styles.stageHoverCtaIcon}
                      />
                      <span>Ver</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </main>
  );
}
