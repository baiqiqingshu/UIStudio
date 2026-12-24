import { FlowchartBox, FlowchartLayout } from './types';
interface DisplayPath {
    data: string;
    masks: {
        data: string;
        width: number;
    }[];
}
/** Only the later edge bridges. Never insert the display vertices into the route. */
export declare function crossingPaths(layout: FlowchartLayout, arrows: FlowchartBox[]): DisplayPath[];
export {};
