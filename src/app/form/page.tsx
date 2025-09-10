import type { SearchParams } from "nuqs/server";
import FormPage from "./client-page";

type PageProps = {
	searchParams: Promise<SearchParams>;
};

export default async function Page({ searchParams }: PageProps) {
	return <FormPage />;
}
