import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getPlayerSummary } from "../../../api/player-summary";
import { logger } from "../../../logger";
import { GameSettingsStoreProvider } from "../../../stores/game-settings/context/provider";
import Loading from "./loading";

export default function GameLayout(props: LayoutProps<"/[playerId]/[gameId]">) {
	return (
		<Suspense fallback={<Loading />}>
			<GameLayoutContent params={props.params}>{props.children}</GameLayoutContent>
		</Suspense>
	);
}

async function GameLayoutContent(
	props: Pick<LayoutProps<"/[playerId]/[gameId]">, "params" | "children">,
) {
	const params = await props.params;

	const playerSummary = await getPlayerSummary(params.playerId);

	if (playerSummary.currentGame === null) {
		logger.info("redirecting to player page");
		redirect(`/${params.playerId}`);
	}
	if (playerSummary.currentGame.id !== params.gameId) {
		logger.info("redirecting to game page");
		redirect(`/${params.playerId}/${playerSummary.currentGame.id}`);
	}

	return (
		<GameSettingsStoreProvider gameId={params.gameId}>{props.children}</GameSettingsStoreProvider>
	);
}
