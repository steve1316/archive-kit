// MaterialUI imports
import { Box, Typography } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";

/** Every line shares one grid cell, so the row keeps the height of the longest one whichever is showing. */
const ROW_SX: SxProps<Theme> = { display: "grid", alignSelf: "stretch", "& > *": { gridArea: "1 / 1" } };

/** Italic and centred, with room at the sides. */
const LINE_SX: SxProps<Theme> = { fontStyle: "italic", textAlign: "center", px: 2 };

/** Props for QuoteLine. */
export interface QuoteLineProps {
	/** Every distinct line this model can show. The caller removes duplicates. */
	lines: readonly string[];
	/** The line to show now, or null for none. */
	active: string | null;
	/** Extra style for the row, such as colour and margin. */
	sx?: SxProps<Theme>;
}

/**
 * Caption row under an animated model that holds its space while the playing motion has no line, so the stage above does not grow and shrink.
 *
 * @param props Component props.
 * @returns The row, or nothing when the model has no lines at all.
 */
export default function QuoteLine({ lines, active, sx }: QuoteLineProps) {
	if (lines.length === 0) {
		return null;
	}

	return (
		<Box sx={[ROW_SX, ...(Array.isArray(sx) ? sx : [sx])]} aria-live="polite">
			{lines.map((line) => (
				<Typography key={line} variant="body2" sx={LINE_SX} style={{ visibility: line === active ? "visible" : "hidden" }}>
					{line}
				</Typography>
			))}
		</Box>
	);
}
