"use client";

import { usePathname } from "next/navigation";

export default function ConditionalShell({ children, nav, aside }) {
  const pathname = usePathname();
  const hideChrome = pathname?.startsWith("/iniciar-sesion");

  return (
    <div data-chrome-hidden={hideChrome ? "true" : "false"}>
      {!hideChrome && nav}
      {!hideChrome && aside}
      {children}
    </div>
  );
}
