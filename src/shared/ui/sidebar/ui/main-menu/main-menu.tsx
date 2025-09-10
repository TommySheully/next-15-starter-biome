import { Command, CommandItem, CommandList } from "@/shared/ui/command";
import { cn } from "@/shared/libs/utils";
import React from "react";
import { Fragment } from "react";
import { isReactElementWithOnClick, isTrigger } from "./utils";
import type { MainMenuProps } from "./main-menu.types";
import { MenuButton, PopoverComponent } from "@/shared/ui";

export const MainMenu = ({
	pathname,
	config,
	navigate,
	size = "l",
}: MainMenuProps) => {
	const path = pathname.split("/")[1] || "";

	return (
		<div className="flex flex-col items-center box-border gap-[24px] w-full flex-1 overflow-y-auto ">
			{config.map(({ key, items, hidden, ...props }) => {
				if (hidden) return null;

				const isActive = key === path;

				const trigger = () => {
					if (isTrigger(props)) {
						const triggerContent = props.trigger(isActive);

						if (items) {
							return React.cloneElement(triggerContent, {
								key,
								...(isReactElementWithOnClick(triggerContent) && {
									onClick: undefined,
									size: size,
								}),
							});
						}

						return <Fragment key={key}>{triggerContent}</Fragment>;
					}

					const { link, activeIcon, defaultIcon } = props;

					return (
						<MenuButton
							key={key}
							variant={isActive ? "active" : "default"}
							size={size}
							activeIcon={activeIcon}
							onClick={() => !items && navigate(link)}
						>
							{defaultIcon}
						</MenuButton>
					);
				};

				if (!items) return trigger();

				return (
					<PopoverComponent
						className={{
							content:
								"w-fit p-0 rounded-md shadow-dark-popup data-[side=right]:-translate-x-0.5",
						}}
						key={key}
						trigger={trigger()}
						side="right"
						align="center"
					>
						{({ closeModal }) => {
							return (
								<Command>
									<CommandList className="py-[8px]">
										{items.map(({ link, label, icon: Icon }) => (
											<CommandItem
												key={link}
												onSelect={() => {
													navigate(link);
													closeModal();
												}}
												className={cn(
													"py-3 px-4 flex flex-row w-[200px] items-center gap-x-2 text-pure-base ",
													"border-b-[1px] border-background-stroke last:border-none",
													"transition-colors hover:bg-transparence-base-3 focus:bg-transparence-base-8",
													"medium-m active:bg-transparence-base-8",
													"cursor-pointer ",
												)}
											>
												{Icon && (
													<Icon className="h-[18px] w-[18px] flex-shrink-0" />
												)}
												<span className="truncate">{label}</span>
											</CommandItem>
										))}
									</CommandList>
								</Command>
							);
						}}
					</PopoverComponent>
				);
			})}
		</div>
	);
};
