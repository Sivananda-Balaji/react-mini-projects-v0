import { useContext } from "react";
import contentStyle from "./Content.module.css";
import { ThemeContext } from "../context/ThemeContext";

const Content = () => {
  const { theme } = useContext(ThemeContext);
  const { contentComponent, contentLight, contentDark } = contentStyle;
  return (
    <div
      className={`${contentComponent} ${theme === "Light" ? contentLight : contentDark}`}
    >
      <h3>Welcome to the Dashboard!</h3>
      <p>This is a simple dashboard application</p>
      <p>
        You can switch between light and dark themes using the button above.
      </p>
    </div>
  );
};

export default Content;
