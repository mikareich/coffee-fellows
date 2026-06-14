export const ONE_MINUTE_IN_MS = 1000 * 60;
export const ONE_HOUR_IN_MS = ONE_MINUTE_IN_MS * 60;
export const ONE_DAY_IN_MS = ONE_HOUR_IN_MS * 24;

function castToGreatestUnit(
	miliseconds: number,
): [number, "days" | "hours" | "minutes"] {
	if (Math.abs(miliseconds) > ONE_DAY_IN_MS) {
		return [Math.round(miliseconds / ONE_DAY_IN_MS), "days"] as const;
	}

	if (Math.abs(miliseconds) > ONE_HOUR_IN_MS) {
		return [Math.round(miliseconds / ONE_HOUR_IN_MS), "hours"] as const;
	}

	return [Math.round(miliseconds / ONE_MINUTE_IN_MS), "minutes"] as const;
}

/** generates RTF string from duration in miliseconds */
export default function formatDuration(miliseconds: number): string {
	const rtf = new Intl.RelativeTimeFormat("en-US");
	const [casted, unit] = castToGreatestUnit(miliseconds);

	if (casted === 0) return "now";

	return rtf.format(casted, unit);
}
