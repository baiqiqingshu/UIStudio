import { FlowchartData } from './types';
interface TextTarget {
    label: string;
    text: string;
    element: Element;
    apply: (value: string) => FlowchartData;
}
export declare function textTarget(target: Element, data: FlowchartData): TextTarget | undefined;
export {};
