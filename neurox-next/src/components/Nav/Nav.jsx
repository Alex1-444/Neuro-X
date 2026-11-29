"use client";

import { useMemo } from "react";
import Image from "next/image";
import { allSessions } from "@/data/allSessions";

import { useState, useRef, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  Search,
  Bell,
  User,
  Users,
  ChevronLeft,
  ChevronRight,
  Home,
  LogOut,
  Settings,
  UserCircle,
} from "lucide-react";
import styles from "./Nav.module.css";

export default function NavMenu() {
  const router = useRouter();
  const pathname = usePathname();
  const [searchValue, setSearchValue] = useState("");
  const [openMenu, setOpenMenu] = useState(null);

  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef(null);

  const notifRef = useRef(null);
  const socialRef = useRef(null);
  const userRef = useRef(null);

  const currentUser = {
    name: "Alex Deyll",
    photo: "/users/alex.jpg",
  };

  useEffect(() => {
    function handleClickOutside(e) {
      const refs = [notifRef, socialRef, userRef, searchRef];
      const clickedInsideSome = refs.some(
        (ref) => ref.current && ref.current.contains(e.target),
      );
      if (!clickedInsideSome) {
        setOpenMenu(null);
        setShowResults(false);
      }
    }
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const toggleMenu = (menu) => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  // Restaura la opacidad del shell cada vez que cambia la ruta
  useEffect(() => {
    const shell = document.getElementById("app-shell");
    if (shell) {
      shell.style.opacity = "1";
      shell.style.transform = "scale(1)";
    }
  }, [pathname]);

  // al hacer click en el logotipo, regresa al hero
  const handleLogoClick = (e) => {
    e.preventDefault();

    const heroEl = document.getElementById("hero");
    const mainEl = document.getElementById("main");

    if (heroEl) {
      heroEl.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (mainEl) {
      mainEl.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Filtramos por título, case-insensitive, ignorando espacios extra
  const filteredResults = useMemo(() => {
    const query = searchValue.trim().toLowerCase();
    if (!query) return [];

    return allSessions.filter((session) =>
      session.title.toLowerCase().includes(query),
    );
  }, [searchValue]);

  // El resultado "principal" es el primer match; el resto son recomendados (máx 6)
  const mainResult = filteredResults[0] || null;
  const recommendedResults = filteredResults.slice(1, 7);

  return (
    <nav className={styles.nav}>
      <div className={styles.leftSection}>
        <button
          onClick={handleLogoClick}
          className={styles.logo}
          aria-label="Ir al inicio"
        >
          <span className={styles.logoX}>X</span>
        </button>
        <div className={styles.navArrows}>
          <button onClick={() => router.back()} className={styles.iconBtn}>
            <ChevronLeft size={30} strokeWidth={1.5} />
          </button>
          <button onClick={() => router.forward()} className={styles.iconBtn}>
            <ChevronRight size={30} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div className={styles.centerSection}>
        <Link
          href="/"
          className={`${styles.homeBtn} ${pathname === "/" ? styles.homeActive : ""}`}
        >
          <Home size={26} strokeWidth={1.5} />
        </Link>

        <div className={styles.searchBox} ref={searchRef}>
          <Search size={32} strokeWidth={1.5} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Busca sesiónes, libros, preguntale a AI-X"
            value={searchValue}
            onChange={(e) => {
              setSearchValue(e.target.value);
              setShowResults(true);
            }}
            onFocus={() => {
              if (searchValue.trim()) setShowResults(true);
            }}
            className={styles.searchInput}
          />

          {showResults && searchValue.trim() && (
            <div className={styles.searchDropdown}>
              {mainResult ? (
                <>
                  {/* Resultado principal — card 9:16 */}
                  <Link
                    href={`/sessions/${mainResult.id}`}
                    className={styles.mainResultCard}
                    onClick={() => setShowResults(false)}
                  >
                    <div className={styles.mainResultImage}>
                      <img src={mainResult.thumbnail} alt={mainResult.title} />
                    </div>
                    <div className={styles.boxResultTitle}>
                      <h2 className={styles.mainResultTitle}>
                        {mainResult.title}
                      </h2>
                      <p className={styles.descriptionCardTitle}>
                        {mainResult.summary ||
                          "Descripción no disponible por el momento"}
                      </p>
                    </div>
                  </Link>

                  {/* Recomendados */}
                  {recommendedResults.length > 0 && (
                    <div className={styles.recommendedSection}>
                      <p className={styles.recommendedLabel}>
                        Quizás también te interese
                      </p>
                      <div className={styles.recommendedGrid}>
                        {recommendedResults.map((item) => (
                          <Link
                            key={item.id}
                            href={`/sessions/${item.id}`}
                            className={styles.recommendedCard}
                            onClick={() => setShowResults(false)}
                          >
                            <img src={item.thumbnail} alt={item.title} />
                            <p>{item.title}</p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <p className={styles.noResults}>
                  Lo sentimos, no tenemos esa sesión
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      <div className={styles.rightSection}>
        <div className={styles.menuWrapper} ref={notifRef}>
          <button
            className={styles.iconBtn}
            aria-label="Notificaciones"
            onClick={(e) => {
              e.stopPropagation();
              toggleMenu("notif");
            }}
          >
            <Bell size={18} />
          </button>
          <div
            className={`${styles.dropdown} ${openMenu === "notif" ? styles.dropdownOpen : ""}`}
          >
            <p className={styles.dropdownTitle}>Notificaciones</p>
            <div className={styles.dropdownEmpty}>
              No tienes notificaciones nuevas
            </div>
          </div>
        </div>

        <div className={styles.menuWrapper} ref={socialRef}>
          <button
            className={styles.iconBtn}
            aria-label="Comunidad"
            onClick={(e) => {
              e.stopPropagation();
              toggleMenu("social");
            }}
          >
            <Users size={18} />
          </button>
          <div
            className={`${styles.dropdown} ${openMenu === "social" ? styles.dropdownOpen : ""}`}
          >
            <p className={styles.dropdownTitle}>Comunidad</p>
            <Link href="/comunidad/amigos" className={styles.dropdownItem}>
              Amigos
            </Link>
            <Link href="/comunidad/grupos" className={styles.dropdownItem}>
              Grupos
            </Link>
            <Link href="/comunidad/mensajes" className={styles.dropdownItem}>
              Mensajes
            </Link>
          </div>
        </div>

        <div className={styles.menuWrapper} ref={userRef}>
          <button
            className={styles.userAvatarBtn}
            onClick={(e) => {
              e.stopPropagation();
              toggleMenu("user");
            }}
            aria-label={`Menú de ${currentUser.name}`}
          >
            {currentUser.photo ? (
              <Image
                src={currentUser.photo}
                alt={currentUser.name}
                width={40}
                height={40}
                className={styles.userAvatarImg}
              />
            ) : (
              <User size={20} />
            )}
          </button>

          <div
            className={`${styles.dropdown} ${openMenu === "user" ? styles.dropdownOpen : ""}`}
          >
            {/* Cabecera con foto y nombre */}
            <div className={styles.userHeader}>
              {currentUser.photo ? (
                <Image
                  src={currentUser.photo}
                  alt={currentUser.name}
                  width={44}
                  height={44}
                  className={styles.userHeaderImg}
                />
              ) : (
                <div className={styles.userHeaderFallback}>
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
              )}
              <div>
                <p className={styles.userHeaderName}>{currentUser.name}</p>
                <p className={styles.userHeaderSub}>Ver mi perfil</p>
              </div>
            </div>

            <div className={styles.dropdownDivider} />

            <Link href="/perfil" className={styles.dropdownItem}>
              <UserCircle size={18} />
              Mi perfil
            </Link>
            <Link href="/configuracion" className={styles.dropdownItem}>
              <Settings size={18} />
              Configuración
            </Link>
            <div className={styles.dropdownDivider} />
            <button className={styles.dropdownItemBtn}>
              <LogOut size={18} />
              Cerrar sesión
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
