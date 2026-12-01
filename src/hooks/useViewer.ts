import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { useCloseOnEscape } from "./useArtViewer.js";

/** History state {@link ViewerSwitch} hands the viewer it opens. */
export interface ViewerSwitchState {
	/** True when the viewer was reached through the switch, so the entry under it is not the entity page the reader came from. */
	viaSwitch?: boolean;
}

/**
 * Close handling for a full-page viewer, with Escape bound to it. Closing lands on the entity page showing what the reader last viewed.
 *
 * Opened from the entity page and left as it was, that page is the history entry underneath, so close goes back one step. Opened from a pasted
 * link, reached through the viewer switch, or changed by the viewer's own picker, the entry underneath is not that view. Close then replaces
 * the viewer with `home` instead.
 *
 * @param home The entity page path, with the query that shows what the viewer has open now.
 * @returns The close handler.
 */
export function useViewerClose(home: string): () => void {
	const location = useLocation();
	const navigate = useNavigate();

	// Captured at mount, since the viewer's picker replaces the address and would drop both the pasted link's `default` key and the switch's state.
	const [opened] = useState(() => ({
		canPop: location.key !== "default" && (location.state as ViewerSwitchState | null)?.viaSwitch !== true,
		search: location.search
	}));

	const close = useCallback(() => {
		if (opened.canPop && location.search === opened.search) {
			void navigate(-1);
			return;
		}
		void navigate(home, { replace: true });
	}, [opened, location.search, navigate, home]);

	useCloseOnEscape(close);

	return close;
}

/**
 * Name the browser tab while the page is mounted, and put the previous name back when it unmounts or the title changes.
 *
 * @param title The tab title, or null or undefined while the page's data is still loading.
 */
export function useDocumentTitle(title: string | null | undefined): void {
	useEffect(() => {
		if (!title) {
			return;
		}
		const previous = document.title;
		document.title = title;
		return () => {
			document.title = previous;
		};
	}, [title]);
}
