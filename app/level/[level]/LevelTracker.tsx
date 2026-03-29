"use client";

import { useEffect } from "react";

export default function LevelTracker({ levelId, levelName }: { levelId: string, levelName: string }) {
  useEffect(() => {
    localStorage.setItem("lastViewed", JSON.stringify({ id: levelId, name: levelName }));
  }, [levelId, levelName]);

  return null;
}
