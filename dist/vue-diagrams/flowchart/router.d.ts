import { FlowchartBox, FlowchartPoint, FlowchartPlacedNode, FlowchartPlacedEdge, FlowchartEdge, FlowchartTheme, FlowchartPlacedRegion } from './types';
export declare function segmentHitsBox(a: FlowchartPoint, b: FlowchartPoint, box: FlowchartBox, clearance?: number): boolean;
/** Grid A* searches visible orthogonal channels around inflated node and header bounds. */
export declare function routeFlowchartEdges(nodes: FlowchartPlacedNode[], regions: FlowchartPlacedRegion[], headerBlocks: FlowchartBox[], edges: FlowchartEdge[], width: number, height: number, theme: FlowchartTheme): FlowchartPlacedEdge[];
