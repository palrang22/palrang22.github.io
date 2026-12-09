import { TIMEZONE } from "../constants/constants";

const ymd = new Intl.DateTimeFormat("en-CA", {
	timeZone: TIMEZONE,
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
});

/** YYYY-MM-DD in the blog's timezone (not UTC, so a 08:00 KST post keeps its own date). */
export function formatDateToYYYYMMDD(date: Date): string {
	return ymd.format(date);
}
