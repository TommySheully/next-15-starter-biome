import { formatISO, set, subDays } from "date-fns";

export const getSubDaysIso = (days?: number) => {
	const date = subDays(new Date(), days ?? 1);
	const startOfDay = set(date, {
		seconds: 0,
		milliseconds: 0,
	});
	return formatISO(startOfDay);
};
