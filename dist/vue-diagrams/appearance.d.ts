import { FishboneAppearance } from './types';
export declare const HEAD_WIDTH_LIMITS: {
    readonly min: 240;
    readonly max: 960;
};
export declare const fishboneAppearanceOptions: {
    readonly headStyle: readonly ["fish", "slim", "shark", "roundfish", "carp", "sunfish", "triangle", "rounded", "label"];
    readonly tailStyle: readonly ["fork", "fan", "crescent", "chevron"];
    readonly spineStyle: readonly ["tapered", "vertebrae", "double", "line"];
    readonly boneStyle: readonly ["curved", "tapered", "jointed", "straight"];
    readonly categoryStyle: readonly ["fin", "pill", "ribbon", "outline"];
    readonly causeStyle: readonly ["dot", "card", "underline"];
};
export declare function fishHeadMetrics(style: FishboneAppearance['headStyle'], headWidth?: number, labelWidth?: number): {
    width: number;
    minHeight: 240 | 160 | 108 | 184 | 230 | 260;
    textWidth: number;
    textCenter: 0.465 | 0.445 | 0.5 | 0.4 | 0.36 | 0.43;
    textY: 0.57 | 0.5 | 0.6 | 0.54;
    textHeightRatio: 0.3 | 0.4 | 0.36 | 0.52 | 0.74 | 0.8;
};
/** Same interpolation used by the painted rib and its cause attachments. */
export declare function bonePoint(x1: number, y1: number, x2: number, y2: number, t: number, style: FishboneAppearance['boneStyle']): {
    x: number;
    y: number;
};
