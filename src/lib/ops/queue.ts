/** How soon an unassigned shoot starts: "23 h · urgent" inside 48 hours, else "3 days". */
export function startsInLabel(hoursLeft: number | null | undefined): { text: string; urgent: boolean } {
  if (hoursLeft === null || hoursLeft === undefined) return { text: "No date", urgent: false };
  if (hoursLeft < 0) return { text: "Started · urgent", urgent: true };
  if (hoursLeft < 48) return { text: `${Math.max(1, Math.round(hoursLeft))} h · urgent`, urgent: true };
  return { text: `${Math.round(hoursLeft / 24)} days`, urgent: false };
}
