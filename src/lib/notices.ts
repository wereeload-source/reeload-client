/** Which icon a notice gets. The server sends no type, so it comes from the title. */
export function noticeTone(title: string): "warn" | "ok" | "bad" | "info" {
  if (/rejected|locked|dropped|released/i.test(title)) return "bad";
  if (/approved|paid|confirmed/i.test(title)) return "ok";
  if (/extra time|to approve|reassign|sent back/i.test(title)) return "warn";
  return "info";
}
