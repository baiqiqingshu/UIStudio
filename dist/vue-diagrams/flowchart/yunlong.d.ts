import { FlowchartTheme, FlowchartThemeOverrides } from './types';
export declare const yunlongSymbolSizes: {
    activity: undefined;
    decision: {
        width: number;
        height: number;
    };
    start: {
        width: number;
        height: number;
    };
    end: {
        width: number;
        height: number;
    };
};
export declare const yunlongCaptionGap = 10;
declare const gradients: {
    readonly activity: readonly ["#ffe8d0", "#fff3e6", "#fffefe"];
    readonly decision: readonly ["#97d077", "#b9e0a3", "#dff1d4"];
};
export declare const yunlongTheme: FlowchartTheme;
export declare function createYunlongPaint(theme: FlowchartThemeOverrides, idPrefix: string): {
    defs: string;
    shadow: string;
    fill(kind: keyof typeof gradients, resolved: string, local?: string): string;
};
export {};
