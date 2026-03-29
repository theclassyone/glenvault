"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type ThemePreset = "light" | "dark" | "github-light" | "github-dark" | "crimson" | "custom";

export interface CustomTheme {
  primary: string;
  isGradient: boolean;
  gradientColor2: string;
  rotation: number;
  isNeon: boolean;
  neonColor: string;
}

interface ThemeContextType {
  theme: ThemePreset;
  customTheme: CustomTheme;
  setTheme: (theme: ThemePreset) => void;
  setCustomTheme: (custom: Partial<CustomTheme>) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEMES = {
  light: {
    "--background": "#ffffff",
    "--foreground": "#0f172a",
    "--primary": "#2563eb",
    "--primary-gradient": "#2563eb",
    "--primary-foreground": "#ffffff",
    "--secondary": "#f8fafc",
    "--secondary-foreground": "#0f172a",
    "--accent": "#f1f5f9",
    "--accent-foreground": "#1e293b",
    "--border": "#e2e8f0",
  },
  dark: {
    "--background": "#020617",
    "--foreground": "#f8fafc",
    "--primary": "#3b82f6",
    "--primary-gradient": "#3b82f6",
    "--primary-foreground": "#ffffff",
    "--secondary": "#0f172a",
    "--secondary-foreground": "#f1f5f9",
    "--accent": "#1e293b",
    "--accent-foreground": "#f8fafc",
    "--border": "#1e293b",
  },
  "github-light": {
    "--background": "#ffffff",
    "--foreground": "#1f2328",
    "--primary": "#0969da",
    "--primary-gradient": "#0969da",
    "--primary-foreground": "#ffffff",
    "--secondary": "#f6f8fa",
    "--secondary-foreground": "#1f2328",
    "--accent": "#f6f8fa",
    "--accent-foreground": "#1f2328",
    "--border": "#d0d7de",
  },
  "github-dark": {
    "--background": "#0d1117",
    "--foreground": "#e6edf3",
    "--primary": "#2f81f7",
    "--primary-gradient": "#2f81f7",
    "--primary-foreground": "#ffffff",
    "--secondary": "#161b22",
    "--secondary-foreground": "#e6edf3",
    "--accent": "#161b22",
    "--accent-foreground": "#e6edf3",
    "--border": "#30363d",
  },
  crimson: {
    "--background": "#1a0505",
    "--foreground": "#ffefef",
    "--primary": "#e11d48",
    "--primary-gradient": "#e11d48",
    "--primary-foreground": "#ffffff",
    "--secondary": "#4c0519",
    "--secondary-foreground": "#ffefef",
    "--accent": "#4c0519",
    "--accent-foreground": "#ffefef",
    "--border": "#881337",
  },
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemePreset>("light");
  const [customTheme, setCustomThemeState] = useState<CustomTheme>({
    primary: "#2563eb",
    isGradient: false,
    gradientColor2: "#9333ea",
    rotation: 90,
    isNeon: false,
    neonColor: "#2563eb",
  });

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        if (userData.themeSettings) {
          setThemeState(userData.themeSettings.theme || "light");
          setCustomThemeState(prev => ({ ...prev, ...userData.themeSettings.custom }));
          return;
        }
      } catch (e) {}
    }

    const storedTheme = localStorage.getItem("theme_settings");
    if (storedTheme) {
      try {
        const { theme: t, custom: c } = JSON.parse(storedTheme);
        setThemeState(t);
        setCustomThemeState(prev => ({ ...prev, ...c }));
      } catch (e) {}
    }
  }, []);

  const saveSettings = (t: ThemePreset, c: CustomTheme) => {
    const settings = { theme: t, custom: c };
    localStorage.setItem("theme_settings", JSON.stringify(settings));
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        userData.themeSettings = settings;
        localStorage.setItem("user", JSON.stringify(userData));
      } catch (e) {}
    }
  };

  const setTheme = (t: ThemePreset) => {
    setThemeState(t);
    saveSettings(t, customTheme);
  };

  const setCustomTheme = (c: Partial<CustomTheme>) => {
    const updated = { ...customTheme, ...c };
    setCustomThemeState(updated);
    saveSettings(theme, updated);
  };

  useEffect(() => {
    const root = document.documentElement;
    const currentTheme = theme === "custom" ? THEMES.dark : THEMES[theme as keyof typeof THEMES];

    if (currentTheme) {
      Object.entries(currentTheme).forEach(([key, value]) => {
        root.style.setProperty(key, value);
      });
    }

    if (theme === "custom") {
      root.style.setProperty("--primary", customTheme.primary);
      const gradValue = customTheme.isGradient 
        ? `linear-gradient(${customTheme.rotation}deg, ${customTheme.primary}, ${customTheme.gradientColor2})`
        : customTheme.primary;
      root.style.setProperty("--primary-gradient", gradValue);
    }

    if (customTheme.isNeon) {
      root.style.setProperty("--shadow-primary", customTheme.neonColor);
      root.classList.add("neon-mode");
    } else {
      root.classList.remove("neon-mode");
    }
  }, [theme, customTheme]);

  return (
    <ThemeContext.Provider value={{ theme, customTheme, setTheme, setCustomTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
};
