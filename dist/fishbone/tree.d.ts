import { FishboneNode } from './types';
export declare const TREE_LIMITS: {
    nodes: number;
    depth: number;
    labelLength: number;
    headLabelLength: number;
};
export declare function validateTree(data: unknown): asserts data is FishboneNode;
export declare function countNodes(node: FishboneNode): number;
