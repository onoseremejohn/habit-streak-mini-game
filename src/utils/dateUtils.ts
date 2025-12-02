// export const getTodayString = (): string => {
//   return new Date().toISOString().split("T")[0];
// };

// export const getYesterdayString = (): string => {
//   const d = new Date();
//   d.setDate(d.getDate() - 1);
//   return d.toISOString().split("T")[0];
// };

// export const isYesterday = (dateString: string): boolean => {
//   return dateString === getYesterdayString();
// };

// -----------

let MOCK_TODAY: string | null = localStorage.getItem("mockToday");

export const setMockToday = (dateString: string) => {
  MOCK_TODAY = dateString;
  localStorage.setItem("mockToday", dateString); // persist
};

export const clearMockToday = () => {
  MOCK_TODAY = null;
  localStorage.removeItem("mockToday");
};

export const getTodayString = (): string => {
  if (MOCK_TODAY) return MOCK_TODAY;
  return new Date().toISOString().split("T")[0]; // YYYY-MM-DD
};

export const getYesterdayString = (): string => {
  const d = new Date(MOCK_TODAY ?? new Date().toISOString());
  d.setDate(d.getDate() - 1);
  return d.toISOString().split("T")[0];
};

export const isYesterday = (dateString: string): boolean => {
  return dateString === getYesterdayString();
};
