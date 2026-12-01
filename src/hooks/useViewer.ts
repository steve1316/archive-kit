import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { useCloseOnEscape } from "./useArtViewer.js";

/** History state {@link ViewerSwitch} hands the viewer it opens. */
export interface ViewerSwitchState {
	/** True when the viewer was reached through the switch, so the entry under it is not the entity page the reader came from. */
	viaSwitch?: boolean;
}

/** What {@link useDocumentMeta} writes into the document head. */
export interface DocumentMeta {
	/** The tab title, or null or undefined while the page's data is still loading. */
	title?: string | null;
	/** The meta description, or null or undefined while the page's data is still loading. */
	description?: string | null;
}

/** The field on the browser's history entry that keeps the view a viewer opened with, so a reload still knows it. */
const OPENED_HOME_FIELD = "archiveKitViewerHome";

/** The site name every tab title ends with, set once by {@link setDocumentTitleSite}. Null leaves titles as the pages give them. */
let siteName: string | null = null;

/**
 * The view the viewer on this history entry opened with, as kept by {@link writeOpenedHome}.
 *
 * @returns The entity page path it opened with, or null when this entry has none.
 */
function readOpenedHome(): string | null {
	const value = (window.history.state as Record<string, unknown> | null)?.[OPENED_HOME_FIELD];
	return typeof value === "string" ? value : null;
}

/**
 * Keep the view the viewer opened with on the current history entry. The router rewrites the entry on every navigation, so this runs after each one.
 *
 * @param home The entity page path the viewer opened with, or null while its data is still loading.
 */
function writeOpenedHome(home: string | null): void {
	const state = window.history.state as Record<string, unknown> | null;
	if (home === null || state?.[OPENED_HOME_FIELD] === home) {
		return;
	}
	window.history.replaceState({ ...state, [OPENED_HOME_FIELD]: home }, "");
}

/**
 * Close handling for a full-page viewer, with Escape bound to it. Closing lands on the entity page showing what the reader last viewed.
 *
 * Opened from the entity page and still on the view it opened with, that page is the history entry underneath, so close goes back one step.
 * Opened from a pasted link, reached through the viewer switch, or moved by the viewer's own picker, the entry underneath is not that view.
 * Close then replaces the viewer with `home` instead. The view counts as moved once `home` differs from its first value after `ready`, so it
 * works whether the picker keeps its choice in the address or in state.
 *
 * @param home The entity page path, with the query that shows what the viewer has open now.
 * @param ready False while `home` is still a placeholder because the viewer's data is loading. Closing before then counts as unmoved.
 * @returns The close handler.
 */
export function useViewerClose(home: string, ready = true): () => void {
	const location = useLocation();
	const navigate = useNavigate();

	// Captured at mount, since the viewer's picker may replace the address and drop both the pasted link's `default` key and the switch's state.
	// A redirect or reload on the landing entry gives it a real key, so the router's entry index is checked too. It stays 0 on that entry.
	const [canPop] = useState(
		() => location.key !== "default" && ((window.history.state as { idx?: number } | null)?.idx ?? 0) > 0 && (location.state as ViewerSwitchState | null)?.viaSwitch !== true
	);
	// The view the viewer opened with, known once its data has loaded. Read back from the history entry after a reload.
	const openedHome = useRef<string | null>(readOpenedHome());

	useEffect(() => {
		if (ready && openedHome.current === null) {
			openedHome.current = home;
		}
		writeOpenedHome(openedHome.current);
	}, [ready, home, location.key]);

	const close = useCallback(() => {
		if (canPop && (openedHome.current === null || openedHome.current === home)) {
			void navigate(-1);
			return;
		}
		void navigate(home, { replace: true });
	}, [canPop, navigate, home]);

	useCloseOnEscape(close);

	return close;
}

/**
 * Set the site name that {@link useDocumentTitle} puts after every page title, such as `Amiya - Arknights Archive`. Call it once at startup,
 * before the first render.
 *
 * @param name The site's full name.
 */
export function setDocumentTitleSite(name: string): void {
	siteName = name;
}

/**
 * Name the browser tab while the page is mounted, and put the previous name back when it unmounts or the title changes. The site name from
 * {@link setDocumentTitleSite}, when one is set, follows the page's title.
 *
 * @param title The page's own title, or null or undefined while the page's data is still loading.
 */
export function useDocumentTitle(title: string | null | undefined): void {
	useEffect(() => {
		if (!title) {
			return;
		}
		const previous = document.title;
		document.title = siteName ? `${title} - ${siteName}` : title;
		return () => {
			document.title = previous;
		};
	}, [title]);
}

/**
 * Set the tab title and the meta description while the page is mounted, and put both back when it unmounts or they change.
 * The description needs a `<meta name="description">` tag in the site's index.html. Without one it is skipped.
 *
 * @param meta The tab title and the description to show.
 */
export function useDocumentMeta(meta: DocumentMeta): void {
	const { title, description } = meta;
	useDocumentTitle(title);
	useEffect(() => {
		if (!description) {
			return;
		}
		const tag = document.querySelector('meta[name="description"]');
		if (!tag) {
			return;
		}
		const previous = tag.getAttribute("content");
		tag.setAttribute("content", description);
		return () => {
			if (previous === null) {
				tag.removeAttribute("content");
			} else {
				tag.setAttribute("content", previous);
			}
		};
	}, [description]);
}
