import { FishboneNode, FishboneTheme, FishbonePreset, ResolvedFishboneTheme } from './types';
export interface DiagramNodeRef {
    path: number[];
    role: 'head' | 'category' | 'cause';
    level: number;
}
export interface DiagramLine {
    kind: 'spine' | 'bone' | 'cause' | 'connector';
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    color: string;
    width: number;
    opacity?: number;
    node?: DiagramNodeRef;
}
export interface DiagramLabel {
    x: number;
    y: number;
    lines: string[];
    color: string;
    size: number;
    weight: number;
    anchor: 'start' | 'middle';
    node?: DiagramNodeRef;
}
export interface DiagramBox {
    kind: 'head' | 'category' | 'cause';
    direction?: number;
    x: number;
    y: number;
    width: number;
    height: number;
    fill: string;
    stroke: string;
    radius: number;
    node?: DiagramNodeRef;
}
export interface DiagramLayout {
    width: number;
    height: number;
    lines: DiagramLine[];
    labels: DiagramLabel[];
    boxes: DiagramBox[];
    theme: ResolvedFishboneTheme;
}
export declare function textWidth(value: string, size: number): number;
export declare function wrapLabel(value: string, maxWidth: number, size: number): string[];
export declare function layoutFishbone(data: FishboneNode, preset?: FishbonePreset, custom?: Partial<FishboneTheme>): DiagramLayout;
