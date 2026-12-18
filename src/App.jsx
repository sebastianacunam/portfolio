import { useEffect, useState } from "react";
import LegacyPortfolio from "./legacy/LegacyPortfolio";
import Portfolio from "./portfolio/Portfolio";

const normalizePath = (pathname) => {
  const clean = pathname.replace(/\/+$/, "");
  return clean === "" ? "/" : clean;
};

const App = () => {
  const [path, setPath] = useState(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const handlePopState = () => {
      setPath(normalizePath(window.location.pathname));
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigateTo = (targetPath) => {
    const normalized = normalizePath(targetPath);
    if (normalized !== path) {
      window.history.pushState({}, "", normalized);
      setPath(normalized);
      window.scrollTo(0, 0);
    }
  };

  if (path === "/v1") {
    return <LegacyPortfolio onNavigateHome={() => navigateTo("/")} />;
  }

  return <Portfolio />;
};

export default App;
