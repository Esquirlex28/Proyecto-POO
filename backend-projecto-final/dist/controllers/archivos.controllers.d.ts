import type { Request, Response } from "express";
export declare const traerCarpetaPrincipal: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const verDentroDeCarpeta: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const hacerArchivoNuevo: (req: Request, res: Response) => Promise<void>;
export declare const modificarArchivo: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const borrarArchivo: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const filtrarPorTipo: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const buscarArchivoPorNombre: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const obtenerArchivoPorID: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const compartirArchivos: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=archivos.controllers.d.ts.map