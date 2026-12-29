export interface FishboneNode {
    id?: string;
    label: string;
    /** Overrides the accent color of this node only. */
    color?: string;
    children?: FishboneNode[];
}
export type FishbonePreset = 'ocean' | 'mono' | 'classic' | 'forest' | 'sunset' | 'midnight' | 'industrial' | 'print' | 'ink' | 'report';
export interface FishboneAppearance {
    headStyle: 'fish' | 'slim' | 'shark' | 'roundfish' | 'carp' | 'sunfish' | 'triangle' | 'rounded' | 'label';
    tailStyle: 'fork' | 'fan' | 'crescent' | 'chevron';
    spineStyle: 'tapered' | 'vertebrae' | 'double' | 'line';
    boneStyle: 'curved' | 'tapered' | 'jointed' | 'straight';
    categoryStyle: 'fin' | 'pill' | 'ribbon' | 'outline';
    causeStyle: 'dot' | 'card' | 'underline';
}
export type ResolvedFishboneTheme = FishboneTheme & FishboneAppearance & Required<Pick<FishboneTheme, 'backgroundPattern' | 'patternColor'>>;
export interface FishboneTheme extends Partial<FishboneAppearance> {
    background: string;
    backgroundPattern?: 'plain' | 'grid' | 'dots';
    patternColor?: string;
    spineColor: string;
    branchColors: string[];
    /** `branch` (default) colors by category; `level` colors by tree level. */
    colorStrategy?: 'branch' | 'level';
    /** Level palette starting at level 1 (head); defaults to `branchColors`. */
    levelColors?: string[];
    textColor: string;
    mutedColor: string;
    /** Fixed head width (240–960); omit for automatic sizing. */
    headWidth?: number;
    headBackground: string;
    headTextColor: string;
    fontFamily: string;
    fontSize: number;
    lineWidth: number;
    nodeRadius: number;
}
export type FishboneNodeRole = 'head' | 'category' | 'cause';
export interface FishboneNodeInfo {
    node: FishboneNode;
    id?: string;
    label: string;
    /** Index path from the root node, e.g. `[]`, `[0]`, `[0, 2]`. */
    path: number[];
    role: FishboneNodeRole;
    /** Tree depth: root 0, category 1, causes 2+. */
    depth: number;
    /** Display level: `depth + 1` (head is 1). */
    level: number;
    parent: FishboneNode | null;
    category: FishboneNode | null;
}
export type ImageFormat = 'png' | 'jpeg' | 'webp' | 'svg';
export interface ExportOptions {
    format?: ImageFormat;
    filename?: string;
    /** Raster multiplier (0.1–4), SVG remains vector. */
    scale?: number;
    /** Lossy image quality (0–1). */
    quality?: number;
    background?: string;
}
export interface FishboneView {
    x: number;
    y: number;
    scale: number;
}
export interface FishboneHandle {
    exportImage: (options?: ExportOptions) => Promise<Blob>;
    download: (options?: ExportOptions) => Promise<void>;
    getSvg: () => string;
    resetView: () => void;
    zoomTo: (scale: number) => void;
}
