export type Season = "Winter" | "Spring" | "Summer" | "Autumn";

export type CalendarSnapshot = {
  year: number;
  season: Season;
};

export function getSeason(month: number): Season {
  if (month >= 2 && month <= 4) return "Spring";
  if (month >= 5 && month <= 7) return "Summer";
  if (month >= 8 && month <= 10) return "Autumn";
  return "Winter";
}

let cachedKey = "";
let cachedSnapshot: CalendarSnapshot = { year: 0, season: "Winter" };

export function getCalendarSnapshot(): CalendarSnapshot {
  const now = new Date();
  const year = now.getFullYear();
  const season = getSeason(now.getMonth());
  const key = `${year}-${season}`;
  if (key !== cachedKey) {
    cachedKey = key;
    cachedSnapshot = { year, season };
  }
  return cachedSnapshot;
}
