import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light") { setDark(false); document.documentElement.classList.add("light"); }
  }, []);

  const toggle = () => {
    setDark((d) => {
      const next = !d;
      if (next) { document.documentElement.classList.remove("light"); localStorage.setItem("theme", "dark"); }
      else { document.documentElement.classList.add("light"); localStorage.setItem("theme", "light"); }
      return next;
    });
  };

  return <ThemeContext.Provider value={{ dark, toggle }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
