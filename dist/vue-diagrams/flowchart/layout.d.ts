import { FlowchartData, FlowchartPreset, FlowchartThemeOverrides, FlowchartLayoutOptions, FlowchartLayout } from './types';
/** Deterministic, DOM-free region grid layout with connection-aware row refinement. */
export declare function layoutFlowchart(data: FlowchartData, preset?: FlowchartPreset, overrides?: FlowchartThemeOverrides, layoutOptions?: Partial<FlowchartLayoutOptions>): FlowchartLayout;
