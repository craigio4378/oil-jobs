import { Job } from "@/lib/jobs";
import styles from "./JobCard.module.css";

interface JobCardProps {
  job: Job;
  onClick: () => void;
}

const typeColors: Record<string, string> = {
  "Full-Time": "green",
  Contract: "accent",
  "Part-Time": "muted",
};

export default function JobCard({ job, onClick }: JobCardProps) {
  return (
    <article className={styles.card} onClick={onClick} role="button" tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick()}>
      <div className={styles.top}>
        <div className={styles.logo}>{job.logo}</div>
        <div className={styles.meta}>
          <span className={styles.company}>{job.company}</span>
          <span className={styles.location}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" style={{ marginRight: 4, flexShrink: 0 }}>
              <path d="M6 1C4.34 1 3 2.34 3 4c0 2.5 3 7 3 7s3-4.5 3-7c0-1.66-1.34-3-3-3z" fill="currentColor" opacity="0.6" />
            </svg>
            {job.location}
          </span>
        </div>
        <span className={`${styles.typeBadge} ${styles[`type_${typeColors[job.type]}`]}`}>
          {job.type}
        </span>
      </div>

      <h2 className={styles.title}>{job.title}</h2>

      <p className={styles.description}>{job.description}</p>

      <div className={styles.bottom}>
        <div className={styles.tags}>
          <span className={styles.tag}>{job.category}</span>
        </div>
        <div className={styles.salaryRow}>
          <span className={styles.salary}>{job.salary}</span>
          <span className={styles.posted}>{job.posted}</span>
        </div>
      </div>

      <div className={styles.applyHint}>
        View details →
      </div>
    </article>
  );
}
