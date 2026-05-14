import { DateTime } from "luxon";

export type DiscountType = "holiday" | "long_rental";

export interface Quote {
  durationInHours: number;
  hourlyRateCents: number;
  originalTotalCents: number;
  effectiveHourlyRateCents: number;
  discountedTotalCents: number;
  discountAmountCents: number;
  discountType: DiscountType | null;
}

export const HOLIDAYS: ReadonlyArray<{ month: number; day: number }> = [
  { month: 1, day: 21 },
  { month: 2, day: 12 },
  { month: 3, day: 4 },
  { month: 5, day: 2 },
  { month: 6, day: 16 },
  { month: 7, day: 26 },
  { month: 8, day: 3 },
  { month: 9, day: 1 },
  { month: 11, day: 5 },
  { month: 12, day: 18 },
];

export const HOLIDAY_DISCOUNT_RATE = 0.17;
export const LONG_RENTAL_HOURLY_DISCOUNT_CENTS = 1000;
export const LONG_RENTAL_MIN_HOURS = 72;

function spanContainsQualifyingHoliday(
  start: DateTime,
  end: DateTime,
): boolean {
  const zone = start.zone;
  const startDayMs = start.startOf("day").toMillis();
  const endDayMs = end.startOf("day").toMillis();

  for (let year = start.year; year <= end.year; year++) {
    for (const { month, day } of HOLIDAYS) {
      const holidayMs = DateTime.fromObject(
        { year, month, day },
        { zone },
      )
        .startOf("day")
        .toMillis();

      if (holidayMs > startDayMs && holidayMs < endDayMs) {
        return true;
      }
    }
  }
  return false;
}

export function calculateQuote({
  start,
  end,
  hourlyRateCents,
}: {
  start: DateTime;
  end: DateTime;
  hourlyRateCents: number;
}): Quote {
  const durationInHours = end.diff(start, "hours").hours || 0;
  const originalTotalCents = hourlyRateCents * durationInHours;

  const candidates: Array<{
    type: DiscountType;
    totalCents: number;
    hourlyCents: number;
  }> = [];

  if (spanContainsQualifyingHoliday(start, end)) {
    const totalCents = Math.round(
      originalTotalCents * (1 - HOLIDAY_DISCOUNT_RATE),
    );
    candidates.push({
      type: "holiday",
      totalCents,
      hourlyCents:
        durationInHours > 0 ? totalCents / durationInHours : hourlyRateCents,
    });
  }

  if (durationInHours > LONG_RENTAL_MIN_HOURS) {
    const hourlyCents = Math.max(
      0,
      hourlyRateCents - LONG_RENTAL_HOURLY_DISCOUNT_CENTS,
    );
    candidates.push({
      type: "long_rental",
      totalCents: hourlyCents * durationInHours,
      hourlyCents,
    });
  }

  const best =
    candidates.length > 0
      ? candidates.reduce((a, b) => (a.totalCents <= b.totalCents ? a : b))
      : null;

  if (!best || best.totalCents >= originalTotalCents) {
    return {
      durationInHours,
      hourlyRateCents,
      originalTotalCents,
      effectiveHourlyRateCents: hourlyRateCents,
      discountedTotalCents: originalTotalCents,
      discountAmountCents: 0,
      discountType: null,
    };
  }

  return {
    durationInHours,
    hourlyRateCents,
    originalTotalCents,
    effectiveHourlyRateCents: best.hourlyCents,
    discountedTotalCents: best.totalCents,
    discountAmountCents: originalTotalCents - best.totalCents,
    discountType: best.type,
  };
}
