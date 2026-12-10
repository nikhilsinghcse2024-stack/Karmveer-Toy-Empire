import { SITE_CONFIG } from "../data/site";

export interface StoreStatus {
  isOpen: boolean;
  istHour: number;
  istMinute: number;
}

export function getStoreOpenStatus(now: Date = new Date()): StoreStatus {
  try {
    const formatter = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      minute: "numeric",
      hour12: false,
    });
    const parts = formatter.formatToParts(now);
    const hourPart = parts.find((p) => p.type === "hour")?.value ?? "12";
    const minutePart = parts.find((p) => p.type === "minute")?.value ?? "0";
    const istHour = Number.parseInt(hourPart, 10) % 24;
    const istMinute = Number.parseInt(minutePart, 10);

    const openMinutes = SITE_CONFIG.hours.openHour24 * 60;
    const closeMinutes = SITE_CONFIG.hours.closeHour24 * 60;
    const currentMinutes = istHour * 60 + istMinute;

    return {
      isOpen: currentMinutes >= openMinutes && currentMinutes < closeMinutes,
      istHour,
      istMinute,
    };
  } catch {
    const h = now.getHours();
    return {
      isOpen: h >= SITE_CONFIG.hours.openHour24 && h < SITE_CONFIG.hours.closeHour24,
      istHour: h,
      istMinute: now.getMinutes(),
    };
  }
}
