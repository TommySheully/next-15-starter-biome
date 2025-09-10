"use client";

import { cn } from "@/shared/libs/utils";
import { Loader } from "lucide-react";

export const Spinner = ({ className }: { className?: string }) => (
	<div
		className={cn("flex h-full w-full items-center justify-center", className)}
	>
		<Loader className="items-center ml-2 inline animate-spin" />
	</div>
);
