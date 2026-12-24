import { Suspense } from "react";
import { getPlayerSummary } from "../../api/player-summary";
import { Navbar } from "../../components/navbar";
import { SettingsStoreProvider } from "../../stores/settings/context/provider";

export default function PlayerLayout(props: LayoutProps<"/[playerId]">) {
	return (
		<SettingsStoreProvider>
			<Suspense fallback={<nav className="navbar h-16" />}>
				<PlayerNavbar params={props.params} />
			</Suspense>
			<main className="mx-auto flex max-w-5xl flex-col items-center gap-4 grow">
				{props.children}
			</main>
		</SettingsStoreProvider>
	);
}

async function PlayerNavbar(props: Pick<LayoutProps<"/[playerId]">, "params">) {
	const params = await props.params;
	const playerSummary = await getPlayerSummary(params.playerId);

	return <Navbar playerSummary={playerSummary} />;
}
