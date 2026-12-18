import { useContext, useState } from "react";
import { ThemeContext } from "../reducer";
import sebasPhoto from "../img/Sebasnew.jpg";
import cvPdf from "../utils/cv2025.pdf";
import { content } from "./i18n";
import ExperienceTimeline from "./ExperienceTimeline";
import ProjectsSection from "./ProjectsSection";
import ContactSection from "./ContactSection";
import styles from "./Portfolio.module.css";

const getInitialLang = () => {
  try {
    const saved = window.localStorage.getItem("portfolio_lang");
    if (saved === "es" || saved === "en") return saved;
  } catch (e) {
    // Ignore storage access errors
  }
  return "es";
};

const Portfolio = () => {
  const theme = useContext(ThemeContext);
  const darkModeOn = theme.state.darkMode;
  const [lang, setLang] = useState(getInitialLang);

  const t = content[lang];

  const toggleLanguage = () => {
    const next = lang === "es" ? "en" : "es";
    setLang(next);
    try {
      window.localStorage.setItem("portfolio_lang", next);
    } catch (e) {
      // Ignore storage access errors
    }
  };

  const toggleTheme = () => {
    theme.dispatch({ type: "TOGGLE" });
  };

  return (
    <div
      className={styles.root}
      data-theme={darkModeOn ? "dark" : "light"}
    >
      <div className={styles.container}>
        {/* Navbar */}
        <header className={styles.navbar}>
          <a href="#top" className={styles.brand}>
            <span className={styles.brandDot} aria-hidden="true" />
            <span>sebastián acuña</span>
          </a>

          <div className={styles.navActions}>
            <nav className={styles.navLinks} aria-label="Main navigation">
              <a href="#experiencia" className={styles.navLink}>
                {t.nav.experience}
              </a>
              <a href="#proyectos" className={styles.navLink}>
                {t.nav.projects}
              </a>
              <a href="#contacto" className={styles.navLink}>
                {t.nav.contact}
              </a>
            </nav>

            <div className={styles.controlGroup}>
              <button
                type="button"
                onClick={toggleLanguage}
                className={styles.iconBtn}
                aria-label="Cambiar idioma"
              >
                <span>{lang === "es" ? "Español" : "English"}</span>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className={`${styles.iconBtn} ${styles.themeIconBtn}`}
                aria-label="Cambiar tema"
              >
                <span aria-hidden="true">{darkModeOn ? "☀" : "🌙"}</span>
                <span className={styles.themeLabel}>
                  {darkModeOn ? t.nav.lightLabel : t.nav.darkLabel}
                </span>
              </button>

              <a
                href={cvPdf}
                download="CV-Sebastian-Acuna.pdf"
                className={`${styles.btnPrimary} ${styles.btnPrimaryCompact}`}
              >
                {t.nav.cv}
              </a>
            </div>
          </div>
        </header>

        {/* Hero */}
        <section id="top" className={styles.heroGrid}>
          <div className={styles.heroCard}>
            <div>
              <a
                href="https://atcsports.io/"
                target="_blank"
                rel="noreferrer"
                className={styles.statusPill}
              >
                <span className={styles.statusDot} aria-hidden="true" />
                <span>{t.hero.badge} ↗</span>
              </a>

              <h1 className={styles.heroTitle}>
                {t.hero.greeting}
                <br />
                {t.hero.role}
              </h1>

              <p className={styles.heroBio}>{t.hero.bio}</p>
            </div>

            <div className={styles.heroCtas}>
              <a href="#contacto" className={styles.btnPrimary}>
                {t.hero.ctaPrimary} →
              </a>
              <a
                href="https://github.com/sebastianacunam"
                target="_blank"
                rel="noreferrer"
                className={styles.btnNeutral}
              >
                GitHub ↗
              </a>
              <a
                href="https://linkedin.com/in/sebastianacunam"
                target="_blank"
                rel="noreferrer"
                className={styles.btnNeutral}
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className={styles.photoCard}>
            <div className={styles.photoFrame}>
              <img
                src={sebasPhoto}
                alt="Sebastián Acuña"
                className={styles.photoImg}
              />
            </div>
            <div className={styles.photoFooter}>
              <span>{t.hero.location}</span>
              <span className={styles.mono}>UTC-3</span>
            </div>
          </div>
        </section>

        {/* Cronología de Experiencia */}
        <ExperienceTimeline t={t.experience} />

        {/* Proyectos */}
        <ProjectsSection t={t.projects} />

        {/* Contacto */}
        <ContactSection t={t.contact} />

        {/* Footer */}
        <footer className={styles.footer}>
          <span>
            © {new Date().getFullYear()} Sebastián Acuña · {t.footer.builtWith}
          </span>
          <span className={styles.mono}>sebastianacunam</span>
        </footer>
      </div>
    </div>
  );
};

export default Portfolio;
