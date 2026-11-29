"use client";

import { useParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { allSessions } from "@/data/allSessions";
import { popularCarousel } from "@/data/CarouselsData";
import SessionCard from "@/components/sessions/SessionCard";
import SaveCollectionModal from "@/components/modals/SaveCollectionModal";
import styles from "./page.module.css";

// si cambias aqui, cambia el titulo de page nadamas.
const categoryLabels = {
  populares: "Populares esta semana",
  neurociencia: "Neurociencia",
  biologia: "Biología",
  astronomia: "Astronomía",
};

const categoryThemes = {
  populares: "themePopulares",
  neurociencia: "themeNeurociencia",
  biologia: "themeBiologia",
  astronomia: "themeAstronomia",
};

export default function CatalogPage() {
  const { category } = useParams();

  const headerSentinelRef = useRef(null);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [modalState, setModalState] = useState({
    isOpen: false,
    position: null,
  });

  const title = categoryLabels[category];
  const themeClass = styles[categoryThemes[category]] || styles.themePopulares;

  const sessions = useMemo(
    () =>
      category === "populares"
        ? popularCarousel
        : allSessions.filter((session) => session.category === category),
    [category],
  );

  const handleOpenModal = useCallback((position) => {
    setModalState({ isOpen: true, position });
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalState({ isOpen: false, position: null });
  }, []);

  useEffect(() => {
    const sentinel = headerSentinelRef.current;
    if (!sentinel) return;

    const scrollContainer = document.querySelector("#main");
    if (!scrollContainer) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        setShowStickyBar(!entry.isIntersecting);
      },
      {
        root: scrollContainer,
        threshold: 0,
      },
    );

    obs.observe(sentinel);
    return () => obs.disconnect();
  }, [category]);

  if (!title) {
    return (
      <div className={styles.notFound}>
        <h1>Categoría no encontrada</h1>
        <Link href="/">Volver al inicio</Link>
      </div>
    );
  }

  return (
    <main className={`${styles.page} ${themeClass}`}>
      <div
        className={`${styles.stickyBar} ${
          showStickyBar ? styles.stickyBarVisible : ""
        }`}
        aria-hidden={!showStickyBar}
      >
        <div className={styles.stickyInner}>
          <h2 className={styles.stickyTitle}>{title}</h2>
        </div>
      </div>

      <header className={styles.header}>
        <h1 className={styles.headerTitle}>{title}</h1>
        <p className={styles.sessionsCount}>
          NeuroX • {sessions.length}{" "}
          {sessions.length === 1 ? "sesión" : "sesiones"}
        </p>
      </header>

      <div ref={headerSentinelRef} className={styles.headerSentinel} />

      {sessions.length === 0 ? (
        <div className={styles.empty}>
          <p>Aún no hay sesiones disponibles en esta categoría.</p>
          <Link href="/" className={styles.exploreLink}>
            Explorar sesiones
          </Link>
        </div>
      ) : (
        <div className={styles.grid}>
          {sessions.map((session) => (
            <SessionCard
              key={session.id}
              session={session}
              onOpenModal={handleOpenModal}
            />
          ))}
        </div>
      )}

      <SaveCollectionModal
        isOpen={modalState.isOpen}
        position={modalState.position}
        sessionId={modalState.position?.sessionId}
        sessionName={modalState.position?.sessionName}
        onClose={handleCloseModal}
      />
    </main>
  );
}
