import { useContext } from "react";
import "./App.css";
import Content from "./components/Content";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { ThemeContext } from "./context/ThemeContext";

function App() {
  const { theme } = useContext(ThemeContext);
  return (
    <div className={`main-component ${theme === "Light" ? "light" : "dark"}`}>
      <Header />
      <Content />
      <Footer />
    </div>
  );
}

export default App;
