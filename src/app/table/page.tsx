import type { SearchParams } from "nuqs/server";
import { ExampleTable } from "@/features/example-table/example-table";

type PageProps = {
	searchParams: Promise<SearchParams>;
};

export default async function Page({ searchParams }: PageProps) {
	return <ExampleTable hasActions={false} />;
}
