import NavMenu from "@/components/Nav/Nav";
import Aside from "@/components/Aside/Aside";
import AppShellClient from "@/components/AppShellClient";

import styles from "./layout.module.css";
import { CollectionProvider } from "@/context/collectionContext";
import { ToastProvider } from "@/context/ToastContext";
import "./globals.css";

export const metadata = {
  title: "NeuroX",
  description: "Aprende neurociencia de forma visual e interactiva",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>
        <CollectionProvider>
          <ToastProvider>
            <AppShellClient styles={styles}>{children}</AppShellClient>
          </ToastProvider>
        </CollectionProvider>
      </body>
    </html>
  );
}
