import { FlowchartData, FlowchartPreset, FlowchartThemeOverrides, FlowchartLayoutOptions, FlowchartHandle } from './flowchart/types';
type __VLS_Props = {
    data: FlowchartData;
    preset?: FlowchartPreset;
    theme?: FlowchartThemeOverrides;
    options?: Partial<FlowchartLayoutOptions>;
};
declare const __VLS_export: import('vue').DefineComponent<__VLS_Props, FlowchartHandle, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    error: (error: Error) => any;
    exported: (blob: Blob) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onError?: ((error: Error) => any) | undefined;
    onExported?: ((blob: Blob) => any) | undefined;
}>, {
    theme: FlowchartThemeOverrides;
    preset: FlowchartPreset;
    options: Partial<FlowchartLayoutOptions>;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
