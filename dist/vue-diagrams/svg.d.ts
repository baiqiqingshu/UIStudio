import { FishboneNode, FishbonePreset, FishboneTheme } from './types';
export { escapeXml } from './xml';
/** Pure renderer; also usable in SSR without a DOM. */
export declare function renderFishboneSvg(data: FishboneNode, preset?: FishbonePreset, custom?: Partial<FishboneTheme>): string;
