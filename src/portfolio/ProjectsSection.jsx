import styles from "./Portfolio.module.css";

const ProjectsSection = ({ t }) => {
  return (
    <section id="proyectos">
      <div className={styles.sectionHeader}>
        <span className={`${styles.eyebrow} ${styles.mono}`}>{t.eyebrow}</span>
        <h2 className={styles.sectionTitle}>{t.title}</h2>
      </div>

      <div className={styles.projectsGrid}>
        {t.items.map((project, index) => {
          const isMustard = index % 2 === 0;
          return (
            <article key={project.id} className={styles.projectCard}>
              <div
                className={`${styles.projectBanner} ${
                  isMustard ? styles.bannerMustard : styles.bannerMagenta
                }`}
              >
                <div>
                  <span className={`${styles.projectDomain} ${styles.mono}`}>
                    {project.domain}
                  </span>
                  <h3 className={styles.projectName}>{project.name}</h3>
                </div>
                <span
                  className={
                    isMustard ? styles.projectTagMustard : styles.projectTagMagenta
                  }
                >
                  {project.tag}
                </span>
              </div>

              <div className={styles.projectBody}>
                <p className={styles.projectDesc}>{project.description}</p>

                <div className={styles.projectFooter}>
                  <div className={styles.tagRow} style={{ marginTop: 0 }}>
                    {project.tech.map((item) => (
                      <span key={item} className={styles.pill}>
                        {item}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.visitLink}
                  >
                    {t.visit} ↗
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default ProjectsSection;
