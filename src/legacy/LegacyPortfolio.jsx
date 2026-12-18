import { useContext } from "react";
import About from "./components/about/about";
import Contact from "./components/contact/Contact";
import Intro from "./components/intro/intro";
import ProductList from "./components/productList/productList";
import Toggle from "./components/toggle/Toggle";
import { ThemeContext } from "../reducer";

const LegacyPortfolio = ({ onNavigateHome }) => {
  const theme = useContext(ThemeContext);
  const darkModeOn = theme.state.darkMode;

  return (
    <div
      style={{
        backgroundColor: darkModeOn ? "#333" : "white",
        color: darkModeOn ? "white" : "inherit",
        position: "relative",
      }}
    >
      <a
        href="/"
        onClick={(e) => {
          if (onNavigateHome) {
            e.preventDefault();
            onNavigateHome();
          }
        }}
        style={{
          position: "fixed",
          top: "12px",
          left: "12px",
          zIndex: 999,
          padding: "6px 12px",
          borderRadius: "999px",
          fontSize: "12px",
          fontWeight: 600,
          textDecoration: "none",
          backgroundColor: darkModeOn ? "#141419" : "#18181b",
          color: "#fdfbf5",
          border: "1px solid rgba(255,255,255,0.2)",
        }}
      >
        ← Portfolio actual
      </a>
      <Toggle />
      <Intro />
      <About />
      <ProductList />
      <Contact />
    </div>
  );
};

export default LegacyPortfolio;
