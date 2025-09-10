"use client";

import {
	DialogDescription,
	DialogFooter,
	DialogHeader,
} from "@/shared/ui/dialog";
import { X } from "@/shared/icons";
import { Button } from "@/shared/ui";
import { useTranslations } from "next-intl";

type DialogNoDataProps = {
	onCancel?: () => void;
};

export const DialogNoData = ({ onCancel }: DialogNoDataProps) => {
	const t = useTranslations();

	return (
		<>
			<DialogHeader>
				<DialogDescription className="sr-only" />
				{t("common.not_found")}
			</DialogHeader>

			<div className={"max-h-[80vh] overflow-auto p-6 text-center"}>
				{t("common.not_found")}
			</div>
			{onCancel && (
				<DialogFooter>
					<Button
						color="secondary"
						size="s"
						onClick={onCancel}
						leftIcon={<X />}
					>
						{t("common.close")}
					</Button>
				</DialogFooter>
			)}
		</>
	);
};

DialogNoData.displayName = "DialogComponent.NoData";
