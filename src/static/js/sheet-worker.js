/* Reads a spreadsheet off the main thread. Only plain cell text comes back. */
importScripts('/vendor/xlsx/xlsx.full.min.js?v=0.20.3');
const MAX_ROWS = 20000, MAX_COLS = 200;
onmessage = e => {
  try {
    const wb = XLSX.read(new Uint8Array(e.data), { type: 'array', dense: true, cellFormula: false, cellHTML: false, cellStyles: false, bookVBA: false, sheetRows: MAX_ROWS + 1 });
    const sheets = [];
    for (const n of wb.SheetNames) {
      const rows = XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: false, defval: '', blankrows: false });
      sheets.push(rows.slice(0, MAX_ROWS).map(r => r.slice(0, MAX_COLS).map(c => String(c))));
    }
    postMessage({ names: wb.SheetNames.slice(), sheets });
  } catch (err) { postMessage({ error: String(err && err.message || err) }); }
};
