import type { CSSProperties } from "react";
import { ChristmasScene } from "./ChristmasScene";
import styles from "./ChristmasEffects.module.css";

const ornaments = [
  { right: "6%", length: "3.25rem", color: "#d18476" },
  { right: "10%", length: "1.75rem", color: "#e3bf78" },
  { right: "15%", length: "2.65rem", color: "#73ba9e" },
];

const flakes = [3, 94, 40, 65, 12, 88, 27, 54, 73, 20, 85, 49, 32, 60, 8, 97, 77, 44, 24, 5, 58, 70, 16, 92];

export function ChristmasEffects() {
  if (process.env.CHRISTMAS_EFFECTS_ENABLED === "false") return null;

  return (
    <div aria-hidden="true" className={styles.effect}>
      {ornaments.map(({ right, length, color }) => (
        <span
          key={right}
          className={styles.ornament}
          style={{ right, height: length, "--ornament-color": color } as CSSProperties}
        />
      ))}
      {flakes.map((left, index) => (
        <span
          key={left}
          className={styles.flake}
          style={{
            left: `${left}%`,
            "--flake-size": `${2 + (index % 4)}px`,
            animationDelay: `-${(index * 1.7) % 12}s`,
            animationDuration: `${9 + (index % 7)}s`,
          } as CSSProperties}
        />
      ))}
    </div>
  );
}

export function ChristmasCorner() {
  if (process.env.CHRISTMAS_EFFECTS_ENABLED === "false") return null;

  return <ChristmasScene />;
}
