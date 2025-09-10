import { type ClassValue, clsx } from "clsx";
import { toast } from "sonner";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

// //add to .env the domain
// export const domain =
// 	process.env.NODE_ENV === "production"
// 		? "https://backoffice.topparcel.dev"
// 		: "http://localhost:3000";

export function preventDefault(e: Event) {
	e.preventDefault();
}

export function handleCopyClick(e: React.MouseEvent<HTMLButtonElement>) {
	const el = e.currentTarget.value;
	navigator.clipboard.writeText(el);
	toast.success("Copied to clipboard", {
		description: `${el.substring(0, 100)}${el.length > 100 ? "......" : ""}`,
	});
}

export const formatBytes = (
	bytes: number,
	decimals = 2,
	size?: "bytes" | "KB" | "MB" | "GB" | "TB" | "PB" | "EB" | "ZB" | "YB",
) => {
	const k = 1000;
	const dm = decimals < 0 ? 0 : decimals;
	const sizes = ["bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];

	if (bytes === 0 || bytes === undefined)
		return size !== undefined ? `0 ${size}` : "0 bytes";
	const i =
		size !== undefined
			? sizes.indexOf(size)
			: Math.floor(Math.log(bytes) / Math.log(k));
	return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
};
