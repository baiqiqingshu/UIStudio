import { ExportOptions } from './types';
export declare function exportSvgImage(svg: string, options?: ExportOptions): Promise<Blob>;
export declare function downloadSvgImage(svg: string, options?: ExportOptions): Promise<void>;
