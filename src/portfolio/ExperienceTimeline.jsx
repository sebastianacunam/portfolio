import styles from "./Portfolio.module.css";

const ExperienceTimeline = ({ t }) => {
  return (
    <section id="experiencia">
      <div className={styles.sectionHeader}>
        <span className={`${styles.eyebrow} ${styles.mono}`}>{t.eyebrow}</span>
        <h2 className={styles.sectionTitle}>{t.title}</h2>
      </div>

      <div className={styles.timeline}>
        <div className={styles.timelineLine} aria-hidden="true" />

        {t.items.map((item) => (
          <article key={item.id} className={styles.timelineItem}>
            <span
              className={`${styles.timelineNode} ${
                item.current ? styles.nodeCurrent : styles.nodePast
              }`}
              aria-hidden="true"
            />

            <div className={styles.expCard}>
              <div className={styles.expHeader}>
                <h3 className={styles.expTitle}>
                  {item.role} ·{" "}
                  {item.companyUrl ? (
                    <a
                      href={item.companyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.companyLink}
                    >
                      {item.company} ↗
                    </a>
                  ) : (
                    <span>{item.company}</span>
                  )}
                </h3>

                <span
                  className={`${styles.mono} ${
                    item.current
                      ? styles.periodBadgeCurrent
                      : styles.periodBadgePast
                  }`}
                >
                  {item.period}
                </span>
              </div>

              <p className={styles.expDesc}>{item.description}</p>

              {item.closingNote && (
                <p className={styles.expClosing}>{item.closingNote}</p>
              )}

              <div className={styles.tagRow}>
                {item.stack.map((tech) => (
                  <span key={tech} className={styles.pill}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ExperienceTimeline;
