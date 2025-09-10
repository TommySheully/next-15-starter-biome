import type { SearchParams } from "nuqs/server";
import { ColorExample } from "./color-example";

type PageProps = {
	searchParams: Promise<SearchParams>;
};

export default async function Page({ searchParams }: PageProps) {
	return <ColorExample />;
}
