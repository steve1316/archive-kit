import type { MouseEvent, ReactNode } from "react";

import { Box, Paper, ToggleButton, ToggleButtonGroup, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import type { SxProps, Theme } from "@mui/material";

import LazySection from "./LazySection.js";

// //////////////////////////////////////////////////////////////////////////////////////////////////
// //////////////////////////////////////////////////////////////////////////////////////////////////
// Styles

/** The tight corner radius of the stage, matching the hero art the card sits beside. */
const TIGHT_RADIUS = "3px";

/**
 * The width of the column the card takes beside a detail page's hero, in px: 330 from md and 426 from lg. Both sites build their first row from
 * it, so the card and its stage are the same size on either site. Below md the card stacks and fills its row instead.
 */
export const ANIMATIONS_COLUMN_WIDTH = { md: 330, lg: 426 } as const;

/** The shortest the stage gets from md up, where it otherwise takes whatever height the card has left. */
const STAGE_MIN_HEIGHT = 240;

/** The section card: translucent so the page backdrop reads through, and a flex column so the stage can take the remaining height. */
const CARD_SX: SxProps<Theme> = (theme) => ({
	p: { xs: 2, md: 2.5 },
	backgroundColor: alpha(theme.palette.background.paper, 0.72),
	backdropFilter: "blur(6px)",
	display: "flex",
	flexDirection: "column",
	minHeight: 0
});

/** The heading, with a 12px gap under it. Never grows, so it cannot push the stage out of the card. */
const HEADING_SX: SxProps<Theme> = { mb: 1.5, flex: "none" };

/** A button row: full width, buttons sharing the width evenly, and an 8px gap under it. */
const ROW_SX: SxProps<Theme> = { flex: "none", width: "100%", mb: 1, "& .MuiToggleButton-root": { flex: 1 } };

/** A compact row: as wide as its buttons and centred, for a secondary choice under a full-width row, such as a facing. */
const COMPACT_ROW_SX: SxProps<Theme> = { flex: "none", alignSelf: "center", mb: 1 };

/** The lazy wrapper around the stage. A flex column that takes the card's remaining height from md up, so the stage inside still fills it. */
const LAZY_SX: SxProps<Theme> = { flex: { md: 1 }, display: "flex", flexDirection: "column", minHeight: 0 };

/**
 * The stage box a site hands to its player's `sx`, and the box the card draws while there is no player. From md up it fills the card's remaining
 * height, which is what lets the slack beside the hero land in the stage. Below md nothing gives the card a height, so it is a square, capped so a
 * tablet-width card does not get a huge one. The stripes come from `palette.stripe`.
 */
export const ANIMATION_STAGE_SX: SxProps<Theme> = (theme) => {
	const dark = theme.palette.stripe?.dark ?? theme.palette.background.default;
	const light = theme.palette.stripe?.light ?? theme.palette.background.paper;
	return {
		position: "relative",
		width: "100%",
		maxWidth: { xs: 480, md: "none" },
		mx: "auto",
		aspectRatio: { xs: "1 / 1", md: "auto" },
		flex: { md: 1 },
		minHeight: { md: STAGE_MIN_HEIGHT },
		border: 1,
		borderColor: "divider",
		borderRadius: TIGHT_RADIUS,
		overflow: "hidden",
		display: "grid",
		placeItems: "center",
		backgroundImage: `linear-gradient(45deg, ${dark} 12.5%, ${light} 12.5%, ${light} 50%, ${dark} 50%, ${dark} 62.5%, ${light} 62.5%, ${light} 100%)`,
		backgroundSize: "5.66px 5.66px",
		cursor: "pointer"
	};
};

// //////////////////////////////////////////////////////////////////////////////////////////////////
// //////////////////////////////////////////////////////////////////////////////////////////////////
// Types

/** One button in an `AnimationsCard` row. */
export interface AnimationsCardOption<V extends string | number> {
	/** The value the row's `onChange` receives when this button is pressed. */
	value: V;
	/** The button text. */
	label: string;
	/** Greys the button out, such as a mode the current subject has no rig for. */
	disabled?: boolean;
}

/** One exclusive button row in an `AnimationsCard`, such as an animation set or a variant. */
export interface AnimationsCardRow<V extends string | number = string | number> {
	/** The row's accessible name. */
	ariaLabel: string;
	/** The pressed button's value. */
	value: V;
	/** The buttons, left to right. */
	options: readonly AnimationsCardOption<V>[];
	/** Draws the row only as wide as its buttons, centred, instead of full width. For a secondary choice under a full-width row. */
	compact?: boolean;
	/**
	 * Called with the newly pressed button's value. Method syntax on purpose, so a row typed for its own values still fits in a list of rows.
	 *
	 * @param value The pressed button's value.
	 */
	onChange(value: V): void;
}

/** Props for AnimationsCard. */
export interface AnimationsCardProps {
	/** Button rows drawn in order between the heading and the stage. Leave a row out when it does not apply. */
	rows?: readonly AnimationsCardRow[];
	/** The site's player, given `ANIMATION_STAGE_SX` as its `sx`. When absent, the card draws an empty stage box so it keeps its size. */
	stage?: ReactNode;
	/** Content under the stage and its caption, such as another `AnimationsToggleRow`. */
	below?: ReactNode;
	/** Mounts `stage` only once the card is scrolled near. The heading and rows render at once. */
	lazy?: boolean;
	/** Placement and sizing in the page's row only, such as a top offset or a height. Never colours, padding or the stage. */
	sx?: SxProps<Theme>;
}

// //////////////////////////////////////////////////////////////////////////////////////////////////
// //////////////////////////////////////////////////////////////////////////////////////////////////
// Components

/**
 * One exclusive button row in the Animations card's style, full width unless `compact`. The card draws its `rows` with it, and a site uses it
 * directly for a row under the stage, so that row looks the same as the ones above. Pressing the already pressed button does nothing.
 *
 * @param props The row.
 * @returns The row.
 */
export function AnimationsToggleRow<V extends string | number>({ ariaLabel, value, options, compact = false, onChange }: AnimationsCardRow<V>) {
	/**
	 * Forwards a press, ignoring the null MUI sends when the pressed button is pressed again.
	 *
	 * @param _event The click.
	 * @param next The newly pressed value, or null.
	 */
	const handleChange = (_event: MouseEvent<HTMLElement>, next: V | null) => {
		if (next !== null) {
			onChange(next);
		}
	};

	return (
		<ToggleButtonGroup value={value} exclusive fullWidth={!compact} size="small" onChange={handleChange} aria-label={ariaLabel} sx={compact ? COMPACT_ROW_SX : ROW_SX}>
			{options.map((option) => (
				<ToggleButton key={option.value} value={option.value} disabled={option.disabled}>
					{option.label}
				</ToggleButton>
			))}
		</ToggleButtonGroup>
	);
}

/**
 * The Animations card both archives show beside a unit's hero: the heading, the site's button rows, the striped stage and its caption, then
 * anything the site puts below. The card owns the look. The site owns the selection state and passes its own player as `stage`.
 *
 * @param props Component props.
 * @returns The card.
 */
export default function AnimationsCard({ rows, stage, below, lazy = false, sx }: AnimationsCardProps) {
	const emptyStage = <Box sx={ANIMATION_STAGE_SX} />;
	let stageNode: ReactNode = stage ?? emptyStage;
	if (stage && lazy) {
		stageNode = (
			<LazySection minHeight={STAGE_MIN_HEIGHT} placeholder={emptyStage} sx={LAZY_SX}>
				{stage}
			</LazySection>
		);
	}

	return (
		<Paper variant="outlined" sx={[CARD_SX, ...(Array.isArray(sx) ? sx : [sx ?? false])]}>
			<Typography variant="h6" component="h2" sx={HEADING_SX}>
				Animations
			</Typography>
			{rows?.map((row) => (
				<AnimationsToggleRow key={row.ariaLabel} {...row} />
			))}
			{stageNode}
			{below}
		</Paper>
	);
}
