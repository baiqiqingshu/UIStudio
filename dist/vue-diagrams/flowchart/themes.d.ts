import { FlowchartPreset, FlowchartTheme, FlowchartThemeOverrides, FlowchartLayoutOptions } from './types';
export declare const flowchartThemes: Record<FlowchartPreset, FlowchartTheme>;
export declare function validateStyle(style: unknown, kind: 'shape' | 'region' | 'edge'): void;
export declare function resolveFlowchartTheme(preset?: FlowchartPreset, overrides?: FlowchartThemeOverrides): FlowchartTheme;
export declare const defaultFlowchartOptions: FlowchartLayoutOptions;
export declare function resolveFlowchartOptions(overrides?: Partial<FlowchartLayoutOptions>): FlowchartLayoutOptions;
