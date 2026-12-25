import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import footerStyle from "./Footer.module.css";

const Footer = () => {
  const { theme } = useContext(ThemeContext);
  const { footerComponent, footerLight, footerDark } = footerStyle;
  return (
    <div
      className={`${footerComponent} ${theme === "Light" ? footerLight : footerDark}`}
    >
      <p>Current Theme: {theme}</p>
    </div>
  );
};

export default Footer;
