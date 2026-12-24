import Link from "next/link";

export default function GettingStartedPage() {
	return (
		<main className="hero h-full">
			<div className="hero-content text-center">
				<div className="max-w-md flex flex-col gap-6">
					<p>
						To get started, make sure{" "}
						<Link
							className="link"
							href="https://help.steampowered.com/en/faqs/view/588C-C67D-0251-C276"
							rel="noopener"
							target="_blank"
						>
							your Steam profile is public
						</Link>
						. Your <span className="text-accent">game details</span> must be public so that Steam
						Bookmarks can determine which game you are currently playing.
					</p>
					<p>
						Then, find your Steam ID by logging into Steam via your web browser or the Steam
						application. From there, click your username in the top-right corner of the window and
						select <span className="text-accent">Account details</span> from the dropdown menu. Your
						17 digit Steam ID will appear near the top of this screen, right below your Steam
						username.
					</p>
					<p>
						Finally, set your Steam overlay browser's home page (in the Steam application:{" "}
						<span className="text-accent">Steam</span> &rarr;{" "}
						<span className="text-accent">Settings</span> &rarr;{" "}
						<span className="text-accent">In Game</span> &rarr;{" "}
						<span className="text-accent">Web browser home page</span>) to{" "}
						<span className="text-secondary">https://steambookmarks.com/&lt;your_steam_id&gt;</span>
					</p>
					<p>
						For example, Robin Walker's Steam Bookmarks URL is{" "}
						<span className="text-secondary">https://steambookmarks.com/76561197960435530</span>
					</p>
					<div>
						<Link className="link" href="/">
							Home Page
						</Link>
					</div>
					<div>
						<Link className="link" href="/faq">
							FAQ
						</Link>
					</div>
				</div>
			</div>
		</main>
	);
}
