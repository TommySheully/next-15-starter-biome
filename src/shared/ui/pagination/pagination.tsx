import * as React from "react";
import { MoreHorizontal } from "lucide-react";

import { cn } from "@/shared/libs";
import { ButtonProps } from "@/shared/ui";
import { Arrow } from "@/shared/icons";

const Pagination = ({ className, ...props }: React.ComponentProps<"nav">) => (
	<nav
		role="navigation"
		aria-label="pagination"
		className={cn("mx-auto flex w-full justify-end", className)}
		{...props}
	/>
);
Pagination.displayName = "Pagination";

const PaginationContent = React.forwardRef<
	HTMLUListElement,
	React.ComponentProps<"ul">
>(({ className, ...props }, ref) => (
	<ul
		ref={ref}
		className={cn("flex flex-row items-center gap-[6px]", className)}
		{...props}
	/>
));
PaginationContent.displayName = "PaginationContent";

const PaginationItem = React.forwardRef<
	HTMLLIElement,
	React.ComponentProps<"li"> & { disabled?: boolean }
>(({ className, disabled, ...props }, ref) => (
	<li
		ref={ref}
		className={cn(
			"p-[16px] border-[1px] border-transparence-10 flex items-center justify-center h-[36px] w-fit rounded-[3px] text-pure-base cursor-pointer",
			"hover:bg-primary-600/30 hover:border-primary-600/30",
			{ "hover:bg-transparent hover:border-transparence-10": disabled },
			className,
		)}
		{...props}
	/>
));
PaginationItem.displayName = "PaginationItem";

type PaginationLinkProps = {
	isActive?: boolean;
} & Pick<ButtonProps, "size" | "variant"> &
	React.ComponentProps<"button">;

const PaginationLink = ({
	className,
	isActive,
	size = "s",
	variant = "link",
	...props
}: PaginationLinkProps) => (
	<button
		aria-current={isActive ? "page" : undefined}
		className={cn(
			"[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
			"disabled:pointer-events-none disabled:opacity-30",
			className,
		)}
		{...props}
	/>
);
PaginationLink.displayName = "PaginationLink";

const PaginationPrevious = ({
	className,
	...props
}: React.ComponentProps<typeof PaginationLink>) => (
	<PaginationLink
		aria-label="Go to previous page"
		size="s"
		className={cn(
			"p-[16px] border-[1px] border-transparence-10 flex items-center justify-center h-[36px] w-[36px] rounded-[3px] text-pure-base cursor-pointer",
			"hover:bg-primary-600/30 hover:border-primary-600/30",
			"disabled:hover:bg-transparent disabled:hover:border-transparence-10",
			className,
		)}
		{...props}
	>
		<Arrow className="w-5 h-5" />
	</PaginationLink>
);
PaginationPrevious.displayName = "PaginationPrevious";

const PaginationNext = ({
	className,
	...props
}: React.ComponentProps<typeof PaginationLink>) => (
	<PaginationLink
		aria-label="Go to next page"
		size="s"
		className={cn(
			"p-[16px] border-[1px] border-transparence-10 flex items-center justify-center h-[36px] w-[36px] rounded-[3px] text-pure-base cursor-pointer",
			"hover:bg-primary-600/30 hover:border-primary-600/30",
			"disabled:hover:bg-transparent disabled:hover:border-transparence-10",
			className,
		)}
		{...props}
	>
		<Arrow className="rotate-180 w-5 h-5" />
	</PaginationLink>
);
PaginationNext.displayName = "PaginationNext";

const PaginationEllipsis = ({
	className,
	...props
}: React.ComponentProps<"span">) => (
	<span
		aria-hidden
		className={cn("flex h-9 w-9 items-center justify-center", className)}
		{...props}
	>
		<MoreHorizontal className="h-4 w-4" />
		<span className="sr-only">More pages</span>
	</span>
);
PaginationEllipsis.displayName = "PaginationEllipsis";

export {
	Pagination,
	PaginationContent,
	PaginationLink,
	PaginationItem,
	PaginationPrevious,
	PaginationNext,
	PaginationEllipsis,
};
