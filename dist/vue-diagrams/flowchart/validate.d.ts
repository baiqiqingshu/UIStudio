import { FlowchartData } from './types';
export declare const FLOWCHART_LIMITS: {
    nodes: number;
    edges: number;
    regions: number;
    labelLength: number;
};
export declare function validateFlowchart(data: unknown): asserts data is FlowchartData;
