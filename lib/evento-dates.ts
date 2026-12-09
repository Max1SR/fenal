/**
 * Utilidades de validación de fechas para eventos de FENAL.
 * Regla de negocio: no se permiten fechas fuera de calendario ni fechas anteriores al día actual.
 */

export function getStartOfToday(): Date {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
}

/**
 * Parsea una fecha/hora (YYYY-MM-DD, YYYY-MM-DDTHH:mm[:ss] o YYYY-MM-DD HH:mm[:ss])
 * y verifica que corresponda a una fecha real del calendario (evita rollovers como 2026-02-31).
 */
export function parseValidCalendarDate(value: string): Date | null {
  if (!value || typeof value !== "string") return null;

  const trimmed = value.trim();
  const match = trimmed.match(
    /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2}))?)?/
  );

  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const hours = match[4] !== undefined ? Number(match[4]) : 0;
    const minutes = match[5] !== undefined ? Number(match[5]) : 0;
    const seconds = match[6] !== undefined ? Number(match[6]) : 0;

    if (
      month < 1 ||
      month > 12 ||
      day < 1 ||
      day > 31 ||
      hours < 0 ||
      hours > 23 ||
      minutes < 0 ||
      minutes > 59 ||
      seconds < 0 ||
      seconds > 59
    ) {
      return null;
    }

    const parsed = new Date(year, month - 1, day, hours, minutes, seconds, 0);
    if (
      parsed.getFullYear() !== year ||
      parsed.getMonth() !== month - 1 ||
      parsed.getDate() !== day
    ) {
      return null;
    }

    return parsed;
  }

  const fallback = new Date(trimmed);
  return isNaN(fallback.getTime()) ? null : fallback;
}

export function isPastCalendarDay(date: Date): boolean {
  return date.getTime() < getStartOfToday().getTime();
}

export function validateEventoDates(
  fechaInicio: string,
  fechaFin?: string | null
): string | null {
  const inicio = parseValidCalendarDate(fechaInicio);
  if (!inicio) {
    return "La fecha de inicio no es válida o está fuera de calendario.";
  }

  if (isPastCalendarDay(inicio)) {
    return "No se pueden registrar eventos en fechas anteriores al día de hoy.";
  }

  if (fechaFin && fechaFin.trim() !== "") {
    const fin = parseValidCalendarDate(fechaFin);
    if (!fin) {
      return "La fecha de fin no es válida o está fuera de calendario.";
    }

    if (isPastCalendarDay(fin)) {
      return "La fecha de fin no puede ser anterior al día de hoy.";
    }

    if (fin <= inicio) {
      return "La fecha de fin debe ser posterior a la fecha de inicio.";
    }
  }

  return null;
}
