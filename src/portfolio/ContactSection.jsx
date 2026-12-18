import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import styles from "./Portfolio.module.css";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ContactSection = ({ t }) => {
  const formRef = useRef(null);
  const [input, setInput] = useState({
    user_name: "",
    user_subject: "",
    user_email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // 'idle' | 'sending' | 'sent' | 'error' | 'incomplete'

  const validate = (values) => {
    const nextErrors = {};
    if (!values.user_name.trim()) nextErrors.user_name = t.errors.required;
    if (!values.user_subject.trim()) nextErrors.user_subject = t.errors.required;
    if (!values.user_email.trim()) {
      nextErrors.user_email = t.errors.required;
    } else if (!EMAIL_REGEX.test(values.user_email.trim())) {
      nextErrors.user_email = t.errors.invalidEmail;
    }
    if (!values.message.trim()) nextErrors.message = t.errors.required;
    return nextErrors;
  };

  const handleChange = (e) => {
    const updated = { ...input, [e.target.name]: e.target.value };
    setInput(updated);
    setErrors(validate(updated));
    if (status !== "idle") setStatus("idle");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(input);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus("incomplete");
      return;
    }

    setStatus("sending");
    emailjs
      .sendForm(
        "service_eyylsip",
        "template_pcy837p",
        formRef.current,
        "NzGKT9oDPSFX-k57X"
      )
      .then(
        () => {
          setStatus("sent");
          setInput({
            user_name: "",
            user_subject: "",
            user_email: "",
            message: "",
          });
          setErrors({});
        },
        () => {
          setStatus("error");
        }
      );
  };

  return (
    <section id="contacto" className={styles.contactCard}>
      <div className={styles.contactInfo}>
        <span
          className={`${styles.eyebrow} ${styles.eyebrowMagenta} ${styles.mono}`}
        >
          {t.eyebrow}
        </span>
        <h2 className={styles.contactTitle}>{t.title}</h2>
        <p className={styles.contactSubtitle}>{t.subtitle}</p>

        <div className={styles.contactLinks}>
          <a
            href="mailto:sebasjam96@gmail.com"
            className={styles.btnNeutral}
          >
            sebasjam96@gmail.com
          </a>
          <a
            href="https://linkedin.com/in/sebastianacunam"
            target="_blank"
            rel="noreferrer"
            className={styles.btnNeutral}
          >
            LinkedIn ↗
          </a>
          <a
            href="https://github.com/sebastianacunam"
            target="_blank"
            rel="noreferrer"
            className={styles.btnNeutral}
          >
            GitHub ↗
          </a>
        </div>
      </div>

      <form ref={formRef} onSubmit={handleSubmit} className={styles.contactForm} noValidate>
        <div className={styles.formRow}>
          <div className={styles.fieldGroup}>
            <input
              type="text"
              name="user_name"
              placeholder={t.namePlaceholder}
              value={input.user_name}
              onChange={handleChange}
              className={styles.input}
            />
            {errors.user_name && (
              <span className={styles.errorText}>{errors.user_name}</span>
            )}
          </div>

          <div className={styles.fieldGroup}>
            <input
              type="email"
              name="user_email"
              placeholder={t.emailPlaceholder}
              value={input.user_email}
              onChange={handleChange}
              className={styles.input}
            />
            {errors.user_email && (
              <span className={styles.errorText}>{errors.user_email}</span>
            )}
          </div>
        </div>

        <div className={styles.fieldGroup}>
          <input
            type="text"
            name="user_subject"
            placeholder={t.subjectPlaceholder}
            value={input.user_subject}
            onChange={handleChange}
            className={styles.input}
          />
          {errors.user_subject && (
            <span className={styles.errorText}>{errors.user_subject}</span>
          )}
        </div>

        <div className={styles.fieldGroup}>
          <textarea
            name="message"
            placeholder={t.messagePlaceholder}
            value={input.message}
            onChange={handleChange}
            className={styles.textarea}
          />
          {errors.message && (
            <span className={styles.errorText}>{errors.message}</span>
          )}
        </div>

        <div>
          <button
            type="submit"
            disabled={status === "sending"}
            className={styles.btnPrimary}
          >
            {status === "sending" ? t.sending : `${t.send} →`}
          </button>
        </div>

        {status === "sent" && (
          <p className={styles.statusSuccess}>{t.sent}</p>
        )}
        {status === "error" && (
          <p className={styles.statusError}>{t.sendError}</p>
        )}
        {status === "incomplete" && (
          <p className={styles.errorText}>{t.errors.incomplete}</p>
        )}
      </form>
    </section>
  );
};

export default ContactSection;
