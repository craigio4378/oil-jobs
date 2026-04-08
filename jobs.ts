.footer {
  border-top: 1px solid var(--border);
  padding: 28px 0;
  background: var(--bg-card);
}

.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.wordmark {
  font-family: var(--font-display);
  font-size: 20px;
  letter-spacing: 0.08em;
  color: var(--text-primary);
}

.copy {
  font-size: 12px;
  color: var(--text-muted);
  font-family: var(--font-mono);
}

.right {
  display: flex;
  gap: 20px;
}

.link {
  font-size: 12px;
  font-family: var(--font-mono);
  color: var(--text-muted);
  letter-spacing: 0.04em;
  transition: color 0.15s;
}

.link:hover {
  color: var(--accent);
}

@media (max-width: 600px) {
  .container {
    flex-direction: column;
    gap: 12px;
    text-align: center;
  }
  .left {
    flex-direction: column;
    gap: 6px;
  }
}
