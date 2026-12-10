export type Period = { start?: string; end?: string; yearonly?: boolean };
export type ResidentInput = { id: string; title: string; periods?: Period[] };

const toTime = (v?: string) => {
	if (!v) return null;
	const t = new Date(v).getTime();
	return Number.isNaN(t) ? null : t;
};

/**
 * Last moment a period counts as running; null = ongoing (no end date).
 * Year-only periods have no real dates, so they sort as 1 January of their year,
 * behind any dated period from that year.
 */
const toEndTime = ({ start, end, yearonly }: Period) => {
	const t = toTime(yearonly ? end || start : end);
	if (t === null) return null;
	const d = new Date(t);
	if (yearonly) return Date.UTC(d.getUTCFullYear(), 0, 1);
	return d.setUTCHours(23, 59, 59, 999);
};

/**
 * Pick current residents (dated period active at `now`, empty end = open-ended).
 * Year-only periods never count as current.
 * If none, fall back to the `limit` most recently ended residents.
 * Each returned resident gets a single `period` (the active one, else the most recently ended one).
 * Residents with only upcoming periods are left out.
 */
export function splitResidents<T extends ResidentInput>(residents: T[], now: number, limit = 5) {
	const normalized = residents.flatMap((r) => {
		const periods = (r.periods ?? [])
			.map((p) => ({ start: toTime(p.start), end: toEndTime(p), raw: p }))
			.filter((p) => p.start !== null || p.end !== null);
		if (!periods.length) return [];
		const isActive = (p: (typeof periods)[number]) =>
			!p.raw.yearonly &&
			(p.start === null || p.start <= now) &&
			(p.end === null || p.end >= now);
		const chosen =
			periods.find(isActive) ??
			periods
				.filter((p) => p.end !== null && p.end < now)
				.sort((a, b) => (b.end as number) - (a.end as number))[0];
		if (!chosen) return [];
		return [{ ...r, period: chosen.raw, endT: chosen.end, active: isActive(chosen) }];
	});

	const strip = ({ endT, active, ...rest }: (typeof normalized)[number]) => rest;

	const current = normalized.filter((r) => r.active);
	if (current.length) return { residents: current.map(strip), mode: 'current' as const };

	const past = normalized
		.filter((r) => r.endT !== null)
		.sort((a, b) => (b.endT as number) - (a.endT as number))
		.slice(0, limit);
	return { residents: past.map(strip), mode: 'past' as const };
}
