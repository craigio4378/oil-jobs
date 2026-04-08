.header {
  border-bottom: 1px solid var(--border);
}

.topBar {
  background: var(--bg-card);
  border-bottom: 1px solid var(--border);
  padding: 8px 0;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text-muted);
}

.topBar .container {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.ticker {
  display: flex;
  align-items: center;
  gap: 8px;
  letter-spacing: 0.03em;
}

.tickerDot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--green);
  box-shadow: 0 0 6px var(--green);
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

.tagline {
  color: var(--text-muted);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.hero {
  padding: 60px 0 52px;
  background:
    radial-gradient(ellipse 60% 40% at 50% 0%, rgba(232, 160, 32, 0.07) 0%, transparent 70%),
    var(--bg);
}

.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 24px;
}

.logoRow {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
}

.logoIcon {
  flex-shrink: 0;
}

.wordmark {
  font-family: var(--font-display);
  font-size: clamp(48px, 8vw, 80px);
  letter-spacing: 0.06em;
  line-height: 1;
  color: var(--text-primary);
}

.subtitle {
  font-size: 16px;
  color: var(--text-secondary);
  font-weight: 300;
  line-height: 1.7;
  margin-bottom: 36px;
  max-width: 480px;
}

.subtitleAccent {
  color: var(--accent);
  font-weight: 500;
}

.stats {
  display: flex;
  align-items: center;
  gap: 24px;
}

.stat {
  display: flex;
  flex-direction: column;
}

.statNum {
  font-family: var(--font-mono);
  font-size: 24px;
  font-weight: 500;
  color: var(--text-primary);
  line-height: 1;
}

.statLabel {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-muted);
  margin-top: 4px;
}

.statDivider {
  width: 1px;
  height: 36px;
  background: var(--border);
}

@media (max-width: 600px) {
  .topBar .container {
    flex-direction: column;
    gap: 4px;
    text-align: center;
  }
  .stats {
    gap: 16px;
  }
  .statNum {
    font-size: 18px;
  }
}
