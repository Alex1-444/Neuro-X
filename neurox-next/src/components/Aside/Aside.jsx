"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Library,
  Music,
  Heart,
  Search,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import styles from "./Aside.module.css";
import { useCollections, FAVORITES_ID } from "@/context/collectionContext";
import useSound from "@/hooks/useSound";

const topNav = [
  { icon: Library, label: "AI-books", href: "/biblioteca" },
  { icon: Music, label: "Tus A. Resúmenes", href: "/musica" },
];

const STORAGE_KEY = "asideCollapsed";

export default function Aside() {
  const pathname = usePathname();
  const { collections } = useCollections();
  const playExpand = useSound("/sounds/sound_aside.mp3", 0.5);

  // Arranca ABIERTO SIEMPRE
  const [collapsed, setCollapsed] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchInputRef = useRef(null);

  // 1) NO leemos attribute/localStorage al montar para evitar "auto-cierre"
  useEffect(() => {
    // mantenemos abierto; no hacemos sincronización aquí
  }, []);

  // 2) Solo escribe el atributo/localStorage cuando el usuario realmente cambia (toggle)
  const didUserToggleRef = useRef(false);

  useEffect(() => {
    if (!didUserToggleRef.current) return;

    document.documentElement.setAttribute(
      "data-aside-collapsed",
      String(collapsed),
    );

    try {
      localStorage.setItem(STORAGE_KEY, String(collapsed));
    } catch {
      /* localStorage no disponible */
    }
  }, [collapsed]);

  const openSearch = () => setSearchOpen(true);

  const closeSearch = () => {
    setSearchOpen(false);
    setQuery("");
  };

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (collapsed) closeSearch();
  }, [collapsed]);

  const toggleCollapsed = () => {
    didUserToggleRef.current = true; // marcar que fue interacción del usuario

    if (collapsed) playExpand(); // suena solo al expandir

    setCollapsed((prev) => !prev);
  };

  const favorites = collections.find((item) => item.id === FAVORITES_ID);
  const userCollections = collections.filter(
    (item) => item.id !== FAVORITES_ID,
  );
  const hasUserCollections = userCollections.length > 0;

  return (
    <aside className={styles.aside}>
      {/* ── Iconos Superiores ── */}
      <nav className={styles.topNav}>
        <ul className={styles.navList}>
          {topNav.map(({ icon: Icon, label, href }, index) => {
            const isActive = pathname === href;

            const link = (
              <Link
                href={href}
                title={collapsed ? label : undefined}
                className={`${styles.navItemContainer} ${
                  isActive ? styles.navItemContainerActive : ""
                }`}
              >
                <div className={styles.navItem}>
                  <Icon
                    size={28}
                    strokeWidth={1.5}
                    className={styles.navIcon}
                  />
                </div>
                <span className={styles.navLabel}>{label}</span>
              </Link>
            );

            // el primer item lleva el boton de toggle a su lado
            if (index === 0) {
              return (
                <li key={href} className={styles.navRow}>
                  {link}
                  <button
                    type="button"
                    className={styles.toggleBtn}
                    onClick={toggleCollapsed}
                    aria-label={
                      collapsed
                        ? "Expandir barra lateral"
                        : "Ocultar barra lateral"
                    }
                    aria-expanded={!collapsed}
                    title={collapsed ? "Expandir" : "Ocultar"}
                  >
                    {collapsed ? (
                      <PanelLeftOpen size={22} strokeWidth={1.7} />
                    ) : (
                      <PanelLeftClose size={22} strokeWidth={1.7} />
                    )}
                  </button>
                </li>
              );
            }
            return <li key={href}>{link}</li>;
          })}
        </ul>
      </nav>

      {/* ── Contenedor de Colecciones del Usuario ── */}
      <div className={styles.playlistsContainer}>
        <div
          className={`${styles.searchWrapper} ${
            searchOpen ? styles.searchWrapperOpen : ""
          }`}
        >
          <button
            type="button"
            className={styles.searchBtn}
            onClick={searchOpen ? closeSearch : openSearch}
            aria-label={
              searchOpen ? "Cerrar búsqueda" : "Buscar en tu biblioteca"
            }
            title={collapsed ? "Buscar en tu biblioteca" : undefined}
          >
            <Search size={20} strokeWidth={1.8} />
          </button>

          <input
            ref={searchInputRef}
            type="text"
            className={styles.searchInput}
            placeholder="Busca en tu biblioteca"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") closeSearch();
            }}
            tabIndex={searchOpen ? 0 : -1}
            aria-hidden={!searchOpen}
          />
        </div>

        <div className={styles.playlistsScroll}>
          {/* Favoritos SIEMPRE visible, fijo */}
          {favorites && (
            <Link
              prefetch={false}
              href={`/collections/${favorites.id}`}
              title={collapsed ? favorites.name : undefined}
              className={`${styles.bookListContainer} ${styles.playlistItemLink}`}
            >
              <div className={styles.favoritesIconWrapper}>
                <Heart size={20} color="white" fill="white" />
              </div>
              <div className={styles.booklistText}>
                <span className={styles.itemLabel}>{favorites.name}</span>
                <span className={styles.itemDescription}>{favorites.span}</span>
              </div>
            </Link>
          )}

          {/* Colecciones creadas por el usuario, o empty state */}
          {hasUserCollections ? (
            userCollections.map((item) => (
              <Link
                key={item.id}
                href={`/collections/${item.id}`}
                title={collapsed ? item.name : undefined}
                className={`${styles.bookListContainer} ${styles.playlistItemLink}`}
              >
                <div className={styles.booklistItem}>
                  <img
                    src={item.img}
                    alt={item.name}
                    className={styles.booklistImg}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className={styles.booklistText}>
                  <span className={styles.itemLabel}>{item.name}</span>
                  <span className={styles.itemDescription}>{item.span}</span>
                </div>
              </Link>
            ))
          ) : (
            <div className={styles.empCollectionMain}>
              <p className={styles.emptyCollectionsText}>
                Agrega colecciones para poder visualizarlas aquí
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
