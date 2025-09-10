import * as React from "react";
import type { DialogProps } from "@radix-ui/react-dialog";
import {
	Command as CommandPrimitive,
	CommandInput as CommandInputPrimitive,
	CommandList as CommandListPrimitive,
	CommandEmpty as CommandEmptyPrimitive,
	CommandGroup as CommandGroupPrimitive,
	CommandItem as CommandItemPrimitive,
	CommandSeparator as CommandSeparatorPrimitive,
} from "cmdk";
import { Search } from "lucide-react";

import { cn } from "@/shared/libs";
import { Dialog, DialogContent } from "@/shared/ui/dialog";

const Command = React.forwardRef<
	React.ElementRef<typeof CommandPrimitive>,
	React.ComponentPropsWithoutRef<typeof CommandPrimitive>
>(({ className, ...props }, ref) => (
	<CommandPrimitive
		ref={ref}
		className={cn("flex h-full w-full flex-col overflow-hidden", className)}
		{...props}
	/>
));
Command.displayName = CommandPrimitive.displayName;

const CommandDialog = ({ children, ...props }: DialogProps) => {
	return (
		<Dialog {...props}>
			<DialogContent className="overflow-hidden p-0">
				<Command className="[&_[cmdk-group-heading]]:px-[8px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-group]]:px-[8px] [&_[cmdk-input-wrapper]_svg]:h-[20px] [&_[cmdk-input-wrapper]_svg]:w-[20px] [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-[8px] [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-[20px] [&_[cmdk-item]_svg]:w-[20px]">
					{children}
				</Command>
			</DialogContent>
		</Dialog>
	);
};

const CommandInput = React.forwardRef<
	React.ElementRef<typeof CommandInputPrimitive>,
	React.ComponentPropsWithoutRef<typeof CommandInputPrimitive>
>(({ className, ...props }, ref) => (
	<div
		className="flex items-center border border-transparence-base-60"
		cmdk-input-wrapper=""
	>
		<CommandInputPrimitive
			ref={ref}
			className={cn(
				"flex h-[40px] w-full rounded-md bg-transparent px-[12px] py-[12px] text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
				className,
			)}
			{...props}
		/>
		<Search className="mr-[12px] h-[20px] w-[20px] shrink-0 opacity-50" />
	</div>
));
CommandInput.displayName = "CommandInput";

const CommandList = React.forwardRef<
	React.ElementRef<typeof CommandListPrimitive>,
	React.ComponentPropsWithoutRef<typeof CommandListPrimitive>
>(({ className, ...props }, ref) => (
	<CommandListPrimitive
		ref={ref}
		className={cn("overflow-y-auto overflow-x-hidden", className)}
		{...props}
	/>
));
CommandList.displayName = "CommandList";

const CommandEmpty = React.forwardRef<
	React.ElementRef<typeof CommandEmptyPrimitive>,
	React.ComponentPropsWithoutRef<typeof CommandEmptyPrimitive>
>((props, ref) => (
	<CommandEmptyPrimitive
		ref={ref}
		className="py-[16px] text-center text-sm"
		{...props}
	/>
));
CommandEmpty.displayName = "CommandEmpty";

const CommandGroup = React.forwardRef<
	React.ElementRef<typeof CommandGroupPrimitive>,
	React.ComponentPropsWithoutRef<typeof CommandGroupPrimitive>
>(({ className, ...props }, ref) => (
	<CommandGroupPrimitive
		ref={ref}
		className={cn(
			"overflow-hidden w-full text-foreground [&_[cmdk-group-heading]]:px-[8px] [&_[cmdk-group-heading]]:py-[6px] [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground",
			className,
		)}
		{...props}
	/>
));
CommandGroup.displayName = "CommandGroup";

const CommandSeparator = React.forwardRef<
	React.ElementRef<typeof CommandSeparatorPrimitive>,
	React.ComponentPropsWithoutRef<typeof CommandSeparatorPrimitive>
>(({ className, ...props }, ref) => (
	<CommandSeparatorPrimitive
		ref={ref}
		className={cn("-mx-[4px] h-px", className)}
		{...props}
	/>
));
CommandSeparator.displayName = "CommandSeparator";

const CommandItem = React.forwardRef<
	React.ElementRef<typeof CommandItemPrimitive>,
	React.ComponentPropsWithoutRef<typeof CommandItemPrimitive>
>(({ className, ...props }, ref) => (
	<CommandItemPrimitive
		ref={ref}
		onClick={() => console.log("CommandPrimitive")}
		className={cn(
			"relative w-full flex gap-[8px] select-none items-center px-[8px] py-[6px] text-sm outline-none data-[disabled=true]:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 cursor-pointer",
			className,
		)}
		{...props}
	/>
));
CommandItem.displayName = "CommandItem";

const CommandShortcut = ({
	className,
	...props
}: React.HTMLAttributes<HTMLSpanElement>) => {
	return (
		<span
			className={cn(
				"ml-auto text-xs tracking-widest text-muted-foreground",
				className,
			)}
			{...props}
		/>
	);
};
CommandShortcut.displayName = "CommandShortcut";

export {
	Command,
	CommandDialog,
	CommandInput,
	CommandList,
	CommandEmpty,
	CommandGroup,
	CommandItem,
	CommandShortcut,
	CommandSeparator,
};
