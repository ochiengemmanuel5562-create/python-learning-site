const PROGRESS_KEY = "pythonSiteProgress";
const THEME_KEY = "pythonSiteTheme";

export function loadProgress() {
  try {
    const saved = localStorage.getItem(PROGRESS_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    return [];
  }
}

export function saveProgress(completedLessons) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(completedLessons));
  } catch (error) {
    console.log("Could not save progress:", error);
  }
}

export function loadTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) {
      return saved === "dark";
    }
  } catch (error) {
    console.log("Could not read theme:", error);
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function saveTheme(isDark) {
  try {
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  } catch (error) {
    console.log("Could not save theme:", error);
  }
}
const DRAFTS_KEY = "pythonSiteDrafts";

export function loadDrafts() {
  try {
    const saved = localStorage.getItem(DRAFTS_KEY);
    const parsed = saved ? JSON.parse(saved) : {};

    if (parsed !== null && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed;
    }
    return {};
  } catch (error) {
    return {};
  }
}

export function saveDrafts(drafts) {
  try {
    localStorage.setItem(DRAFTS_KEY, JSON.stringify(drafts));
  } catch (error) {
    console.log("Could not save drafts:", error);
  }
}
import {
  loadProgress,
  saveProgress,
  loadTheme,
  saveTheme,
  loadDrafts,
  saveDrafts,
} from "./storage.js";

const STATS_KEY = "pythonSiteStats";

export function loadStats() {
  try {
    const saved = JSON.parse(localStorage.getItem(STATS_KEY));

    if (saved && typeof saved === "object") {
      return {
        xp: Number.isFinite(saved.xp) ? saved.xp : 0,
        streak: Number.isFinite(saved.streak) ? saved.streak : 0,
        lastActive: typeof saved.lastActive === "string" ? saved.lastActive : "",
      };
    }
  } catch (error) {
    // fall through to the defaults below
  }

  return { xp: 0, streak: 0, lastActive: "" };
}

export function saveStats(stats) {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch (error) {
    console.log("Could not save stats:", error);
  }
}