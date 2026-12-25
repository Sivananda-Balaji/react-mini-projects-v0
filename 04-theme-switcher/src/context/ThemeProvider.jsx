import { useState } from "react";
import { ThemeContext } from "./ThemeContext";

export const ThemeProvider = ({ children }) => {
  const [themeValue, setThemeValue] = useState("Light");
  const themeContextValue = {
    theme: themeValue,
    toggleTheme: () =>
      setThemeValue((prev) => (prev === "Light" ? "Dark" : "Light")),
  };

  return <ThemeContext value={themeContextValue}>{children}</ThemeContext>;
};

export default ThemeProvider;
