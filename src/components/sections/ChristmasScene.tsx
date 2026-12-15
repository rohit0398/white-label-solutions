"use client";

import { useState } from "react";
import { useSite } from "@/components/site/SiteProvider";
import { useMessages } from "@/components/site/useMessages";
import { englishMessage } from "@/lib/messages";
import { ChristmasSnowman, ChristmasTree } from "./ChristmasCharacters";
import styles from "./ChristmasEffects.module.css";

export function ChristmasScene() {
  const translateCopy = useMessages();
  const { openChristmasOffer } = useSite();
  const [waving, setWaving] = useState(false);
  const [lit, setLit] = useState(false);
  const snowmanLabel = translateCopy(englishMessage("ChristmasEffects.snowman"));
  const treeLabel = translateCopy(englishMessage("ChristmasEffects.tree"));

  if (openChristmasOffer) {
    return (
      <div className={styles.controls}>
        <button type="button" aria-haspopup="dialog" className={styles.offerButton} onClick={openChristmasOffer}>
          <ChristmasSnowman className={styles.snowman} />
          <ChristmasTree className={styles.character} lit />
          <span>{translateCopy(englishMessage("ChristmasOffer.open"))}</span>
        </button>
      </div>
    );
  }

  return (
    <div className={styles.controls}>
      <button type="button" className={styles.characterButton} aria-label={snowmanLabel} title={snowmanLabel} aria-pressed={waving} onClick={() => setWaving(!waving)}>
        <ChristmasSnowman className={styles.snowman} waving={waving} />
      </button>
      <button type="button" className={styles.characterButton} aria-label={treeLabel} title={treeLabel} aria-pressed={lit} onClick={() => setLit(!lit)}>
        <ChristmasTree className={styles.character} lit={lit} />
      </button>
    </div>
  );
}
