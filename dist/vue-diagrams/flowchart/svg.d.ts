import { FlowchartData, FlowchartPreset, FlowchartThemeOverrides, FlowchartLayoutOptions } from './types';
/** Standalone SVG renderer; supports SSR and the shared PNG/JPEG/WebP/SVG exporter. */
export declare function renderFlowchartSvg(data: FlowchartData, preset?: FlowchartPreset, theme?: FlowchartThemeOverrides, options?: Partial<FlowchartLayoutOptions>, idPrefix?: string): string;
