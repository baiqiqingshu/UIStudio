import { FishboneNode, FishboneNodeInfo, FishbonePreset, FishboneTheme, FishboneHandle, FishboneView } from './types';
type __VLS_Props = {
    data: FishboneNode;
    preset?: FishbonePreset;
    theme?: Partial<FishboneTheme>;
    interactive?: boolean;
    nodeClick?: (info: FishboneNodeInfo) => void;
};
declare const __VLS_export: import('vue').DefineComponent<__VLS_Props, FishboneHandle, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    error: (error: Error) => any;
    exported: (blob: Blob) => any;
    "view-change": (view: FishboneView) => any;
    "node-click": (info: FishboneNodeInfo) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onError?: ((error: Error) => any) | undefined;
    onExported?: ((blob: Blob) => any) | undefined;
    "onView-change"?: ((view: FishboneView) => any) | undefined;
    "onNode-click"?: ((info: FishboneNodeInfo) => any) | undefined;
}>, {
    theme: Partial<FishboneTheme>;
    preset: FishbonePreset;
    interactive: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
