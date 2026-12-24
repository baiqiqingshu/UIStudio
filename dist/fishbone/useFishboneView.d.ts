import { ComputedRef } from 'vue';
import { FishboneView } from './types';
export declare function useFishboneView(enabled: ComputedRef<boolean>, onChange: (view: FishboneView) => void): {
    viewport: import('vue').Ref<HTMLElement | null, HTMLElement | null>;
    view: import('vue').ShallowRef<FishboneView, FishboneView>;
    dragging: import('vue').Ref<boolean, boolean>;
    zoomTo: (scale: number) => void;
    resetView: () => void;
};
