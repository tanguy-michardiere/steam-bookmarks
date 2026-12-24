import type { Metadata } from "next";
import { ClientAnalytics } from "../components/client-analytics";
import { Footer } from "../components/footer";
import { env } from "../env";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata: Metadata = {
	title: "Steam Bookmarks",
	description: "Customizable home page for the Steam overlay browser",
};

export default function RootLayout(props: LayoutProps<"/">) {
	return (
		<html className="h-full" lang="en">
			<body className="font-sans antialiased h-full flex flex-col">
				{props.children}
				<Footer />
				{env.ANALYTICS && <ClientAnalytics />}
				{env.SPEED_INSIGHTS && <SpeedInsights />}
			</body>
		</html>
	);
}
