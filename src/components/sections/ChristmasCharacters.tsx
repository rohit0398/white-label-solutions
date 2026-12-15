import styles from "./ChristmasEffects.module.css";

export function ChristmasSnowman({ className, waving = false }: { className?: string; waving?: boolean }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path className={styles.arm} d="m27 26 8-7m-2 2 4 1m-4-1 1-4" fill="none" stroke="#ac8054" strokeWidth="1.5" strokeLinecap="round" />
      <path d="m13 27-7-6m2 2-3 1" fill="none" stroke="#ac8054" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="20" cy="29" r="9" fill="#dcecf3" stroke="#91a8b4" />
      <circle cx="20" cy="16" r="7" fill="#f7fbfe" stroke="#91a8b4" />
      <path d="M14 11h12V5H15zm-3-1h18v3H11z" fill="#263845" stroke="#8396a3" strokeWidth=".8" />
      <path d="M17 16h.1m6 0h.1m-3 12h.1m-.1 5h.1" stroke="#344552" strokeWidth="2" strokeLinecap="round" />
      <path d="m19 18 7 1-7 2z" fill="#de813e" />
      <path d="M13 22h14v3H13zm10 2h3v7h-3z" fill={waving ? "#3c9b78" : "#bf5360"} />
    </svg>
  );
}

export function ChristmasTree({ className, lit = false }: { className?: string; lit?: boolean }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M17 31h6v7h-6z" fill="#a87952" />
      <path d="M20 6 10 19h5L8 26h6l-9 8h30l-9-8h6l-7-7h5z" fill="#23634d" stroke="#71a98f" strokeLinejoin="round" />
      <path className={styles.star} d="m20 1 1.5 3 3.5.5-2.5 2.5.5 3.5-3-1.7-3 1.7.5-3.5L15 4.5l3.5-.5z" fill={lit ? "#ffdf86" : "#c4a266"} />
      <g fill="#ffdc83" opacity={lit ? 1 : 0.28}>
        <circle cx="19" cy="15" r="1.5" /><circle cx="23" cy="21" r="1.5" />
        <circle cx="16" cy="23" r="1.5" /><circle cx="26" cy="29" r="1.5" />
        <circle cx="13" cy="31" r="1.5" /><circle cx="20" cy="28" r="1.5" />
      </g>
    </svg>
  );
}
