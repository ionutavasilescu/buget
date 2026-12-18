/* Buget familie – preluarea notificărilor ING în aplicație */
function inbox() {
  const sh = foaie('Notificări ING');
  const n = sh.getLastRow();
  if (n < 2) return { items: [] };
  const v = sh.getRange(2, 1, n - 1, 5).getValues();
  const items = [];
  v.forEach(r => {
    if (r[4] || !r[2]) return;
    const t = r[0] instanceof Date ? Utilities.formatDate(r[0], FUS_ORAR, "yyyy-MM-dd'T'HH:mm") : String(r[0]);
    items.push({ id: String(r[3]), text: String(r[2]), time: t });
  });
  return { items: items };
}
function ack(ids) {
  const sh = foaie('Notificări ING');
  const n = sh.getLastRow();
  if (n < 2 || !ids || !ids.length) return { ok: true };
  const set = {}; ids.forEach(i => set[String(i)] = 1);
  const v = sh.getRange(2, 4, n - 1, 2).getValues();
  const now = new Date();
  const out = v.map(r => [set[String(r[0])] && !r[1] ? now : r[1]]);
  sh.getRange(2, 5, n - 1, 1).setValues(out);
  return { ok: true };
}
