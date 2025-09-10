import { cn } from "@/shared/libs/utils";
import { useTranslations } from "next-intl";

export const NoData = ({ className }: { className?: string }) => {
	const t = useTranslations();

	return (
		<div
			className={cn(
				"flex justify-center items-center h-full w-full bg-card p-4 rounded-md",
				className,
			)}
		>
			<span className="text-center">{t("common.not_found")}</span>
		</div>
	);
};
