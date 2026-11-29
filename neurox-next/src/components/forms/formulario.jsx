"use client";

import { useMemo, useState } from "react";
import styles from "./formulario.module.css";
import {
  ChevronLeft,
  Brain,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  LockKeyhole,
} from "lucide-react";

export default function AuthPage() {
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [showLoginPw, setShowLoginPw] = useState(false);
  const [showRegisterPw, setShowRegisterPw] = useState(false);

  const isRegister = mode === "register";

  const backHref = "../FRONT-PAGE/NeuroX.portada.html";

  const onSwitch = (target) => {
    setMode(target);
  };

  const loginAriaLabel = useMemo(() => "Formulario Inicia Sesión", []);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <a className={styles.back} href={backHref} aria-label="Volver">
          <ChevronLeft size={28} strokeWidth={2} />
        </a>

        <div className={styles.brand}>
          <Brain size={30} strokeWidth={2} />
          <h1 className={styles.title}>
            Neuro<span>X</span>
          </h1>
        </div>
      </header>

      <main className={styles.main}>
        <section
          className={`${styles.card} ${isRegister ? styles.regActive : ""}`}
        >
          {/* LOGIN */}
          <form
            aria-label={loginAriaLabel}
            className={`${styles.form} ${isRegister ? styles.formHidden : styles.formVisible}`}
            onSubmit={(e) => e.preventDefault()}
          >
            <div className={styles.iconWrap}>
              <User size={40} strokeWidth={1.5} />
            </div>

            <h2 className={styles.h2}>Inicia Sesión</h2>
            <p className={styles.sub}>Lee, Visualiza, Aprende</p>

            <div className={styles.field}>
              <Mail className={styles.fieldIcon} size={18} strokeWidth={2} />
              <input
                type="email"
                placeholder=" "
                required
                id="loginEmail"
                name="loginEmail"
              />
              <label htmlFor="loginEmail">Correo</label>
            </div>

            <div className={styles.field}>
              <Lock className={styles.fieldIcon} size={18} strokeWidth={2} />
              <input
                type={showLoginPw ? "text" : "password"}
                placeholder=" "
                required
                id="loginPassword"
                name="loginPassword"
              />
              <label htmlFor="loginPassword">Contraseña</label>

              <button
                type="button"
                className={styles.eyeBtn}
                onClick={() => setShowLoginPw((v) => !v)}
                aria-label={
                  showLoginPw ? "Ocultar contraseña" : "Mostrar contraseña"
                }
              >
                {showLoginPw ? (
                  <EyeOff size={18} strokeWidth={2} />
                ) : (
                  <Eye size={18} strokeWidth={2} />
                )}
              </button>
            </div>

            <label className={styles.terms}>
              <input type="checkbox" required />
              <span>
                Acepto los <a href="#">Términos</a> y la{" "}
                <a href="#">Política de privacidad</a>
              </span>
            </label>

            <button type="submit" className={styles.primaryBtn}>
              Iniciar Sesión
            </button>

            <p className={styles.switchText}>
              ¿No tienes cuenta?{" "}
              <button
                type="button"
                className={styles.switchBtn}
                onClick={() => onSwitch("register")}
              >
                Regístrate
              </button>
            </p>
          </form>

          {/* REGISTER */}
          <form
            className={`${styles.form} ${isRegister ? styles.formVisible : styles.formHidden}`}
            onSubmit={(e) => e.preventDefault()}
          >
            <h2 className={styles.h2}>Crea tu cuenta</h2>
            <p className={styles.sub}>Descubre un mundo en 3D</p>

            <div className={styles.field}>
              <User className={styles.fieldIcon} size={18} strokeWidth={2} />
              <input
                type="text"
                placeholder=" "
                required
                id="nombre"
                name="nombre"
              />
              <label htmlFor="nombre">Nombre:</label>
            </div>

            <div className={styles.field}>
              <Mail className={styles.fieldIcon} size={18} strokeWidth={2} />
              <input
                type="email"
                placeholder=" "
                required
                id="registerEmail"
                name="registerEmail"
              />
              <label htmlFor="registerEmail">Correo:</label>
            </div>

            <div className={styles.field}>
              <Lock className={styles.fieldIcon} size={18} strokeWidth={2} />
              <input
                type={showRegisterPw ? "text" : "password"}
                placeholder=" "
                required
                id="registerPassword"
                name="registerPassword"
              />
              <label htmlFor="registerPassword">Contraseña:</label>

              <button
                type="button"
                className={styles.eyeBtn}
                onClick={() => setShowRegisterPw((v) => !v)}
                aria-label={
                  showRegisterPw ? "Ocultar contraseña" : "Mostrar contraseña"
                }
              >
                {showRegisterPw ? (
                  <EyeOff size={18} strokeWidth={2} />
                ) : (
                  <Eye size={18} strokeWidth={2} />
                )}
              </button>
            </div>

            <div className={styles.field}>
              <LockKeyhole
                className={styles.fieldIcon}
                size={18}
                strokeWidth={2}
              />
              <input
                type="password"
                placeholder=" "
                required
                id="passwordConfirm"
                name="passwordConfirm"
              />
              <label htmlFor="passwordConfirm">Confirmar Contraseña:</label>
            </div>

            <label className={styles.terms}>
              <input type="checkbox" required />
              <span>
                Acepto los <a href="#">Términos</a> y la{" "}
                <a href="#">Política de privacidad</a>
              </span>
            </label>

            <button type="submit" className={styles.primaryBtn}>
              Crear Cuenta
            </button>

            <p className={styles.switchText}>
              ¿Ya tienes cuenta?{" "}
              <button
                type="button"
                className={styles.switchBtn}
                onClick={() => onSwitch("login")}
              >
                Inicia Sesión
              </button>
            </p>
          </form>
        </section>
      </main>
    </div>
  );
}
