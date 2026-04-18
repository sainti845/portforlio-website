/**
 * Human-readable tenure like "1 yr 10 mos" (aligned with LinkedIn-style labels).
 * Uses calendar month boundaries; if end day is before start day in the month, that month is not counted.
 */
export function formatTenureShort(startDate: Date, endDate: Date = new Date()): string {
  let totalMonths =
    (endDate.getFullYear() - startDate.getFullYear()) * 12 +
    (endDate.getMonth() - startDate.getMonth());
  if (endDate.getDate() < startDate.getDate()) {
    totalMonths -= 1;
  }
  if (totalMonths < 0) {
    totalMonths = 0;
  }

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const parts: string[] = [];
  if (years > 0) {
    parts.push(`${years} yr${years === 1 ? '' : 's'}`);
  }
  if (months > 0) {
    parts.push(`${months} mo${months === 1 ? '' : 's'}`);
  }

  if (parts.length === 0) {
    return '< 1 mo';
  }

  return parts.join(' ');
}
