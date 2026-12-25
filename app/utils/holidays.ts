const oneDayMs = 86_400_000;

// New Year's Day, July 4 and Christmas
const fixedHolidays = ["1-1", "7-4", "12-25"];

function isFixedHoliday(day: Date) {
  return fixedHolidays.includes(`${day.getUTCMonth() + 1}-${day.getUTCDate()}`);
}

// The US holidays most jobs give off; day is midnight UTC
export function isHoliday(day: Date) {
  const month = day.getUTCMonth() + 1;
  const date = day.getUTCDate();
  const monday = day.getUTCDay() === 1;
  const thursday = day.getUTCDay() === 4;
  const friday = day.getUTCDay() === 5;

  const memorialDay = monday && month === 5 && date > 24;
  const laborDay = monday && month === 9 && date < 8;
  const thanksgiving = thursday && month === 11 && date > 21 && date < 29;
  if (memorialDay || laborDay || thanksgiving) return true;
  if (isFixedHoliday(day)) return true;

  // One on a weekend moves the day off to the Friday or Monday
  if (friday) return isFixedHoliday(new Date(day.getTime() + oneDayMs));
  if (monday) return isFixedHoliday(new Date(day.getTime() - oneDayMs));
  return false;
}
