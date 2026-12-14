/** How pressing a notice is. The server sends no type, so it comes from the title. */
export function noticeTone(title: string): "warn" | "ok" | "bad" | "info" {
  if (/rejected|locked|dropped|released/i.test(title)) return "bad";
  if (/extra time|to approve|reassign|sent back|needs approval|overdue|declined|rescheduled|changes needed/i.test(title)) return "warn";
  if (/approved|paid|confirmed/i.test(title)) return "ok";
  return "info";
}

/** What a notice is about, for its icon. Null leaves the icon to the tone. */
export function noticeTopic(title: string): "people" | "late" | "money" | "files" | null {
  if (/to assign|declined|rescheduled|reassign|dropped|assigned/i.test(title)) return "people";
  if (/overdue|extra time/i.test(title)) return "late";
  if (/paid|price change/i.test(title)) return "money";
  if (/files ready/i.test(title)) return "files";
  return null;
}
