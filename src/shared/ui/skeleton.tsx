import type { HTMLAttributes } from "react";
import { cn } from "@/shared/libs";

function Skeleton({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
	return (
		<div
			className={cn("animate-pulse bg-transparence-base-7", className)}
			{...props}
		/>
	);
}

export { Skeleton };
