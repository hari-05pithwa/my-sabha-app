export const getSundaysInMonth = (monthStr) => {
  // monthStr format: "January-2026"
  const [monthName, year] = monthStr.split("-");
  const monthIndex = new Date(`${monthName} 1, ${year}`).getMonth();
  
  let date = new Date(year, monthIndex, 1);
  let sundays = [];

  while (date.getMonth() === monthIndex) {
    if (date.getDay() === 0) { // 0 is Sunday
      sundays.push(new Date(date));
    }
    date.setDate(date.getDate() + 1);
  }
  return sundays;
};