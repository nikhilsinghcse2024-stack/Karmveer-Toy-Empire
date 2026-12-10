import { useEffect, useState } from "react";

export interface MotionPreferences {
  prefersReducedMotion: boolean;
  isLowEndOrMobile: boolean;
  disableHeavyEffects: boolean;
}

export function useMotionPreferences(): MotionPreferences {
  const [prefs, setPrefs] = useState<MotionPreferences>(() => {
    if (typeof window === "undefined") {
      return { prefersReducedMotion: false, isLowEndOrMobile: false, disableHeavyEffects: false };
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const narrow = window.innerWidth < 768;
    const lowCores =
      typeof navigator !== "undefined" &&
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 4;
    const mobile = narrow || lowCores;
    return {
      prefersReducedMotion: reduced,
      isLowEndOrMobile: mobile,
      disableHeavyEffects: reduced || mobile,
    };
  });

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const reduced = media.matches;
      const narrow = window.innerWidth < 768;
      const lowCores =
        typeof navigator !== "undefined" &&
        typeof navigator.hardwareConcurrency === "number" &&
        navigator.hardwareConcurrency <= 4;
      const mobile = narrow || lowCores;
      setPrefs({
        prefersReducedMotion: reduced,
        isLowEndOrMobile: mobile,
        disableHeavyEffects: reduced || mobile,
      });
    };

    update();
    media.addEventListener("change", update);
    window.addEventListener("resize", update);
    return () => {
      media.removeEventListener("change", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return prefs;
}
