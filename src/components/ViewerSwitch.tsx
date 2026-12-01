import { useCallback } from "react";
import type { MouseEvent } from "react";
import { useNavigate } from "react-router-dom";

// MaterialUI imports
import { ToggleButton, ToggleButtonGroup } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";

import type { ViewerSwitchState } from "../hooks/useViewer.js";

/** White button text, for the dark header of a full-page viewer. */
const GROUP_SX: SxProps<Theme> = { "& .MuiToggleButton-root": { color: "common.white" } };

/** One of an entity's full-page viewers. */
export interface ViewerSwitchView {
	/** Stable id of the view, matched against `value`. */
	value: string;
	/** Button text. */
	label: string;
	/** Route of this view on what is showing now, or null when it has nothing to show there. */
	to: string | null;
}

/** Props for ViewerSwitch. */
export interface ViewerSwitchProps {
	/** Every viewer of the entity, in button order. */
	views: readonly ViewerSwitchView[];
	/** The view showing now. */
	value: string;
	/** Accessible name of the button group. */
	ariaLabel: string;
}

/**
 * Switch between an entity's full-page viewers, drawn only when another view has something to show. It replaces the history entry, so
 * `useViewerClose` in the next viewer still leaves the viewers in one step.
 *
 * @param props Component props.
 * @returns The switch, or nothing when no other view has something to show.
 */
export default function ViewerSwitch({ views, value, ariaLabel }: ViewerSwitchProps) {
	const navigate = useNavigate();

	// A click on the selected button passes null, so only a real switch navigates.
	const handleChange = useCallback(
		(_event: MouseEvent<HTMLElement>, next: string | null) => {
			const to = views.find((view) => view.value === next && view.value !== value)?.to;
			if (to) {
				void navigate(to, { replace: true, state: { viaSwitch: true } satisfies ViewerSwitchState });
			}
		},
		[navigate, views, value]
	);

	if (!views.some((view) => view.value !== value && view.to !== null)) {
		return null;
	}

	return (
		<ToggleButtonGroup size="small" exclusive value={value} onChange={handleChange} sx={GROUP_SX} aria-label={ariaLabel}>
			{views.map((view) => (
				<ToggleButton key={view.value} value={view.value} disabled={view.value !== value && view.to === null}>
					{view.label}
				</ToggleButton>
			))}
		</ToggleButtonGroup>
	);
}
