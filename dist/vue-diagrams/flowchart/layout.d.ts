import { FlowchartData, FlowchartPreset, FlowchartThemeOverrides, FlowchartLayoutOptions, FlowchartPlacedRegion, FlowchartLayout } from './types';
export declare function regionHeaderPosition(region: FlowchartPlacedRegion, align: FlowchartLayoutOptions['regionHeaderAlign']): {
    x: number;
    anchor: string;
};
export declare function regionTextMetrics(preset: FlowchartPreset, fontSize: number): {
    titleSize: number;
    titleStep: number;
    descriptionSize: number;
    descriptionStep: number;
};
/** Deterministic, DOM-free region grid layout with connection-aware row refinement. */
export declare function layoutFlowchart(data: FlowchartData, preset?: FlowchartPreset, overrides?: FlowchartThemeOverrides, layoutOptions?: Partial<FlowchartLayoutOptions>): FlowchartLayout;
