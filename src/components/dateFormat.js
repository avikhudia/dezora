const DMY_PATTERN = /^(\d{2})\/(\d{2})\/(\d{4})$/;
const ISO_PATTERN = /^(\d{4})-(\d{2})-(\d{2})/;

export function isRealCalendarDate(day, month, year) {
  if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) return false;
  if (year < 1000 || year > 9999 || month < 1 || month > 12 || day < 1) return false;
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

export function displayToIso(text) {
  const match = DMY_PATTERN.exec(String(text || "").trim());
  if (!match) return "";
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  if (!isRealCalendarDate(day, month, year)) return "";
  return `${match[3]}-${match[2]}-${match[1]}`;
}

export function isoToDisplay(value) {
  const match = ISO_PATTERN.exec(String(value || "").trim());
  if (!match) return "";
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (!isRealCalendarDate(day, month, year)) return "";
  return `${match[3]}/${match[2]}/${match[1]}`;
}

export function formatIssueDate(value) {
  const display = isoToDisplay(value);
  if (display) return display;
  const raw = String(value || "").trim();
  return raw || "—";
}

function coerceToDmy(raw) {
  const trimmed = String(raw || "").trim();
  const iso = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (iso && isRealCalendarDate(Number(iso[3]), Number(iso[2]), Number(iso[1]))) {
    return `${iso[3]}/${iso[2]}/${iso[1]}`;
  }
  const loose = trimmed.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{4})$/);
  if (!loose) return "";
  return `${loose[1].padStart(2, "0")}/${loose[2].padStart(2, "0")}/${loose[3]}`;
}

function withSlashes(digits) {
  if (digits.length <= 2) return digits.length === 2 ? `${digits}/` : digits;
  if (digits.length <= 4) {
    const month = `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits.length === 4 ? `${month}/` : month;
  }
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4, 8)}`;
}

export function formatDmyTyping(raw, previous = "") {
  const coerced = coerceToDmy(raw);
  if (coerced) return coerced;

  let digits = String(raw || "").replace(/\D/g, "").slice(0, 8);
  const previousDigits = String(previous || "").replace(/\D/g, "");
  const deletedOnlySlash = previous.endsWith("/") && (raw === previous.slice(0, -1) || digits === previousDigits);
  if (deletedOnlySlash) digits = digits.slice(0, -1);
  return withSlashes(digits);
}
