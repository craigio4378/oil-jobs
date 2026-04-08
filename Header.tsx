import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.left}>
          <span className={styles.wordmark}>OIL JOBS</span>
          <span className={styles.copy}>
            © {new Date().getFullYear()} Oil Jobs. Canada&apos;s Oil &amp; Gas Job Board.
          </span>
        </div>
        <div className={styles.right}>
          <a href="mailto:jobs@oiljobs.ca" className={styles.link}>
            Post a Job
          </a>
        </div>
      </div>
    </footer>
  );
}
