import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import headerStyle from "./Header.module.css";

const Header = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { headerLight, headerDark, headerComponent, butttonComponent } =
    headerStyle;
  return (
    <div
      className={`${headerComponent} ${theme === "Light" ? headerLight : headerDark}`}
    >
      <h2>My DashBoard</h2>
      <button onClick={toggleTheme} className={`${butttonComponent}`}>
        Switch to {theme === "Light" ? "Dark" : "Light"} Mode
      </button>
    </div>
  );
};

export default Header;
