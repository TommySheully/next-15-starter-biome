import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
	/* config options here */
	output: "standalone",
	eslint: {
		dirs: [],
		ignoreDuringBuilds: true,
	},
	experimental: {
		// typedRoutes: true,
	},
};

const withNextIntl = createNextIntlPlugin({
	experimental: {
		createMessagesDeclaration: "./messages/en.json",
	},
});

export default withNextIntl(nextConfig);
