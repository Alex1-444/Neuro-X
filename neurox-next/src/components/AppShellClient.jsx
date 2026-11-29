"use client";

import { usePathname } from "next/navigation";
import NavMenu from "@/components/Nav/Nav";
import Aside from "@/components/Aside/Aside";

export default function AppShellClient({ children, styles }) {
  const pathname = usePathname();
  const hideChrome = pathname?.startsWith("/iniciar-sesion");

  return (
    <div
      id="app-shell"
      className={styles.appShell}
      data-chrome-hidden={hideChrome ? "true" : "false"}
    >
      {!hideChrome && <NavMenu />}
      {!hideChrome && <Aside />}

      <main id="main" className={styles.main}>
        {children}
      </main>
    </div>
  );
}
