// //////////////////////////////////////////////////////////////////////////////////////////////////
// //////////////////////////////////////////////////////////////////////////////////////////////////
// Public API

// The single entry point consumers import from. The `exports` map exposes only this file, so nothing reaches an app by a deep import.

// Imported for its `declare module` alone, which is what puts the kit's extra palette slots on MUI's `Palette` for a consumer. A side-effect
// import survives declaration emit and cannot be tidied away by a later refactor, which a lone type re-export can.
import "./theme/augmentation.js";

// //////////////////////////////////////////////////////////////////////////////////////////////////
// //////////////////////////////////////////////////////////////////////////////////////////////////
// Components

export { default as AnimationsCard, ANIMATION_STAGE_SX, ANIMATIONS_COLUMN_WIDTH, AnimationsToggleRow } from "./components/AnimationsCard.js";
export type { AnimationsCardOption, AnimationsCardProps, AnimationsCardRow } from "./components/AnimationsCard.js";
export { default as AnimationStage } from "./components/AnimationStage.js";
export type { AnimationStageProps, StageEntry, StageMessageKind, StageRuntime } from "./components/AnimationStage.js";
export { default as ArchiveNavbar } from "./components/ArchiveNavbar.js";
export type { NavItem, SearchOption } from "./components/ArchiveNavbar.js";
export { default as ArtPlaceholder } from "./components/ArtPlaceholder.js";
export { default as ArtZoomControls } from "./components/ArtZoomControls.js";
export { default as CardGrid } from "./components/CardGrid.js";
export type { CardGridSize } from "./components/CardGrid.js";
export { default as ErrorBoundary } from "./components/ErrorBoundary.js";
export { default as FilterChip } from "./components/FilterChip.js";
export { default as FilterPanel } from "./components/FilterPanel.js";
export { default as HideNavbar, NAVBAR_ATTRIBUTE } from "./components/HideNavbar.js";
export { default as HighlightedName } from "./components/HighlightedName.js";
export { default as IndexSummaryBar } from "./components/IndexSummaryBar.js";
export { default as LazySection } from "./components/LazySection.js";
export { default as LevelSlider } from "./components/LevelSlider.js";
export { default as LoadError } from "./components/LoadError.js";
export { default as MobileStoryReader } from "./components/MobileStoryReader.js";
export type { MobileStoryReaderProps, StoryChoice, StoryControl, StoryCurrentLine, StoryLine } from "./components/MobileStoryReader.js";
export { default as PageBackdrop } from "./components/PageBackdrop.js";
export { default as QuoteLine } from "./components/QuoteLine.js";
export type { QuoteLineProps } from "./components/QuoteLine.js";
export { default as RankBar } from "./components/RankBar.js";
export { default as SelectableText } from "./components/SelectableText.js";
export { default as SkinBackdrop } from "./components/SkinBackdrop.js";
export { default as ScrollToTop } from "./components/ScrollToTop.js";
export { default as ScrollToTopOnNavigate } from "./components/ScrollToTopOnNavigate.js";
export { default as StarRankPicker } from "./components/StarRankPicker.js";
export { default as StoryCorner } from "./components/StoryCorner.js";
export type { StoryCornerProps } from "./components/StoryCorner.js";
export { default as StoryEndCard, STORY_END_Z } from "./components/StoryEndCard.js";
export type { StoryEndCardProps, StoryEndLink } from "./components/StoryEndCard.js";
export { default as StoryLogPanel } from "./components/StoryLogPanel.js";
export type { StoryLogPanelProps } from "./components/StoryLogPanel.js";
export { default as StorySettingsCard } from "./components/StorySettingsCard.js";
export type { StorySettingsCardProps } from "./components/StorySettingsCard.js";
export { default as StorySettingsPanel } from "./components/StorySettingsPanel.js";
export type { StorySettingsPanelProps } from "./components/StorySettingsPanel.js";
export { default as StorySkipIcon } from "./components/StorySkipIcon.js";
export { default as ViewerSwitch } from "./components/ViewerSwitch.js";
export type { ViewerSwitchProps, ViewerSwitchView } from "./components/ViewerSwitch.js";

// `FilterRows` ships three named parts rather than a default, since a filter panel composes them.
export { ChipRow, ChipRowDivider, RarityChipRow } from "./components/FilterRows.js";
export type { RarityFilterEntry, SimpleFilterEntry } from "./components/FilterRows.js";

export type { ActiveFilter, SortOption } from "./components/IndexSummaryBar.js";

// //////////////////////////////////////////////////////////////////////////////////////////////////
// //////////////////////////////////////////////////////////////////////////////////////////////////
// Helpers

// Art layout. The aspect constants are GFL's measurements and keep GFL's names for now - K3 settles whether a second game renames them or
// supplies its own. The `sx` helpers and `ART_TOP_ANCHOR` are shape-independent.
export { ART_TOP_ANCHOR, CARD_ASPECT, ENEMY_CARD_ASPECT, ENEMY_HERO_CARD_ASPECT, FAB_EXPAND_SX, HOC_CARD_ASPECT, PLACEHOLDER_SX, cardArtSx, containArtSx, heroArtSx } from "./lib/artLayout.js";

// Name search. `findNameMatch` is what produces the tuple `HighlightedName` takes, and folds case and punctuation so "hk416" matches "HK-416".
export { findNameMatch, matchesAnyName, normaliseName } from "./lib/nameSearch.js";

// Data primitives. The URL maps and the asset host arrive as arguments, since a Vite macro cannot live in an installed package.
export { createAssetUrls } from "./lib/assets.js";
export type { AssetUrls } from "./lib/assets.js";
export { createDataStore } from "./lib/dataStore.js";
export type { DataStore, DataStoreOptions } from "./lib/dataStore.js";
export { shardFor } from "./lib/shards.js";
export type { Shard } from "./lib/shards.js";

// Release dates and templated skill text.
export { formatRelease } from "./lib/formatRelease.js";
export type { Release, ReleasePrecision } from "./lib/formatRelease.js";
export { describeTemplate } from "./lib/skillText.js";
export type { TemplateOptions } from "./lib/skillText.js";
export { isTextClick, readOnHandlers } from "./lib/events.js";
export { fillBelowNavbar } from "./lib/layout.js";

// //////////////////////////////////////////////////////////////////////////////////////////////////
// //////////////////////////////////////////////////////////////////////////////////////////////////
// Theme

export { createArchiveTheme } from "./theme/index.js";
export type { ArchivePaletteOptions, ArchiveThemeOptions } from "./theme/index.js";
export { FONT_STACK, archiveTypography } from "./theme/typography.js";
export type { DomainColours } from "./theme/augmentation.js";

// //////////////////////////////////////////////////////////////////////////////////////////////////
// //////////////////////////////////////////////////////////////////////////////////////////////////
// Hooks

export { useArtPanBounds, useCloseOnEscape } from "./hooks/useArtViewer.js";
export { useAudioGate } from "./hooks/useAudioGate.js";
export type { AudioGate, AudioGatePlayOptions } from "./hooks/useAudioGate.js";
export { useCloseOnOutsidePress } from "./hooks/useCloseOnOutsidePress.js";
export { useFullscreen } from "./hooks/useFullscreen.js";
export type { FullscreenState } from "./hooks/useFullscreen.js";
export { useMediaSession } from "./hooks/useMediaSession.js";
export type { MediaSessionInfo } from "./hooks/useMediaSession.js";
export { MOBILE_LANDSCAPE_QUERY, MOBILE_QUERY, useIsMobile } from "./hooks/useMobileLayout.js";
export { isControlTarget, isTextTarget, useStoryKeys } from "./hooks/useStoryKeys.js";
export type { StoryKeys } from "./hooks/useStoryKeys.js";
export { useStorySettings } from "./hooks/useStorySettings.js";
export type { StorySettingRange, StorySettings, StorySettingsState } from "./hooks/useStorySettings.js";
export { setDocumentTitleSite, useDocumentMeta, useDocumentTitle, useViewerClose } from "./hooks/useViewer.js";
export type { DocumentMeta } from "./hooks/useViewer.js";
export { useZoomPan } from "./hooks/useZoomPan.js";
export type { UseZoomPanOptions, UseZoomPanResult, ZoomPanTransform } from "./hooks/useZoomPan.js";
