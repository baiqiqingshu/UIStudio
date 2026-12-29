import { FishbonePreset, FishboneTheme, ResolvedFishboneTheme } from './types';
export declare const fishboneThemes: Record<FishbonePreset, ResolvedFishboneTheme>;
export declare function isColor(value: unknown): boolean;
export declare function resolveTheme(preset?: FishbonePreset, custom?: Partial<FishboneTheme>): ResolvedFishboneTheme;
