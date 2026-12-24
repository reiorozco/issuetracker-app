"use client";

import React, { useSyncExternalStore } from "react";
import { IconButton } from "@radix-ui/themes";
import { MdDarkMode, MdLightMode } from "react-icons/md";

type Appearance = "light" | "dark";

// The theme lives on <html> (set before paint by ThemeScript), so read it as an
// external store instead of copying it into state from an effect.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

const getSnapshot = (): Appearance =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

// Unknown on the server: render hidden until hydrated to avoid an icon mismatch.
const getServerSnapshot = (): Appearance | null => null;

function ThemeToggle() {
  const current = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const mounted = current !== null;
  const theme: Appearance = current ?? "light";

  const toggle = () => {
    const next: Appearance = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;

    root.classList.remove("light", "dark");
    root.classList.add(next);
    root.style.colorScheme = next;

    try {
      localStorage.setItem("theme", next);
    } catch {
      // ignore storage failures (private mode, etc.)
    }
  };

  return (
    <IconButton
      variant="ghost"
      color="gray"
      radius="full"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      // Avoid a hydration mismatch on the icon: only reflect real state once mounted.
      style={mounted ? undefined : { visibility: "hidden" }}
    >
      {theme === "dark" ? (
        <MdLightMode size="1.25em" />
      ) : (
        <MdDarkMode size="1.25em" />
      )}
    </IconButton>
  );
}

export default ThemeToggle;
